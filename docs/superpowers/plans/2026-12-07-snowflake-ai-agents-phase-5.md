# Snowflake and AI Agents courses, phase 5, implementation plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Finish both courses: Snowflake Stages 11 to 14 (dashboards, sharing and open formats, Cortex AI, Snowflake as code) and AI agents Stages 6 to 8 (Cortex Agents, evals, capstone), with the checker rules they need, drawings and site counts.

**Architecture:** Same engines as phases 1 to 4. The Snowflake checker gains `dash_valid` (downloads a `.dash` file from the course workspace with `GET`, checks its JSON shape and runs each datasource's SQL) and `streamlit_exists` (reads `SHOW STREAMLITS` and `DESCRIBE STREAMLIT`). The agent checker gains an `at_least` live expectation. Snowflake 13 and 14 and AI agents 6 are lessons only (spec decision 13).

**Tech Stack:** phase 4 stack. No new Python dependencies in either course venv. The Streamlit app runs inside Snowflake on the warehouse runtime, with packages from `environment.yml`.

**Spec:** `docs/superpowers/specs/2026-12-05-snowflake-and-ai-agents-courses-design.md`. Amendments in this phase (committed with this plan): decision 21 records that phase 5 is built as one phase before any smoke test; new decision 23 records the phase 5 findings (Streamlit warehouse runtime, `.dash` shape, Snowflake-managed Iceberg storage, AI agents Stages 7 and 8 on `RAW` only, `at_least`).

## Global Constraints

- Everything in the phase 1 to 4 plans' Global Constraints still holds: no Unicode category `So` characters; no co-author trailer (commit with `git commit-tree`); never stage the user's edits in root `.gitignore`, `assets/ask.css`, `assets/ask.js`, `netlify/ask.test.mjs`, `netlify/functions/ask.mjs`; draw-like-me drawings; Markdown lessons built to HTML; `exercises/` and `originals/` byte-identical; three hint levels with hint 3 a complete solution that passes the check on its own; one quiz file per stage with correct answers spread across letters; catch-up files are idempotent and never use `OR REPLACE` except on views and procedures; every serverless feature an exercise turns on is left suspended or off.
- `LEARN_SNOWFLAKE.RAW` is never changed (100 / 99 / 113 rows; `credit_card` totals 87100). Phase 5 adds no users or roles and no grants to `LEARN_READER`.
- New Snowflake objects (all in `LEARN_SNOWFLAKE.WORK`): internal stage `APPS`; Streamlit `ORDERS_APP` (warehouse runtime, `QUERY_WAREHOUSE = LEARN_WH`, main file `streamlit_app.py`); Iceberg table `ORDERS_ICEBERG` (`CATALOG = 'SNOWFLAKE'`, `EXTERNAL_VOLUME = 'SNOWFLAKE_MANAGED'`, copy of `RAW.RAW_ORDERS`, 99 rows); workspace file `dashboards/orders.dash` in `COURSE_WS`. The database drop in `reset` removes all of them.
- Every `CREATE STREAMLIT` sets `RUNTIME_NAME = 'SYSTEM$WAREHOUSE_RUNTIME'` (spec decision 23). App folders ship `environment.yml` with packages from the `snowflake` channel and never a `pyproject.toml`.
- Dashboards read only `LEARN_SNOWFLAKE.DBT_PROD.ORDERS` and `LEARN_SNOWFLAKE.DBT_PROD.CUSTOMER_ORDERS` (built in Stage 7). The course `.dash` has no filters, so every datasource's SQL runs as written.
- AI agents Stages 7 and 8 ask questions about `LEARN_SNOWFLAKE.RAW` only and run SQL through the Stage 4 `check_sql` guard as `LEARN_READER` with secondary roles `NONE` (ready-made `prepare(conn)` inside each scaffold). Default model `claude-haiku-5-5`, `max_tokens` 1024 per call.
- Lessons-only stages (Snowflake 13 and 14, AI agents 6) have lessons and a quiz, no exercises and no checks. Their lessons say the feature needs a card on a trial where the docs say so, and show the SQL or API calls as read-only examples.
- Facts about Snowflake features are checked against docs.snowflake.com, and Anthropic API facts against docs.anthropic.com; URLs go in each task report. Where the docs contradict this plan, follow the docs and report it.

## Review Focus

- A `.dash` file that is not valid JSON (a trailing comma after the learner's edit): one failed test that names the line and column, not a checker crash, and no SQL run. Test: `test_dash_valid_reports_bad_json_line` (Task 1).
- A tile that lists a datasource id missing from `datasources` (a typo): a failed test naming the tile and the missing id, before any SQL runs. Test: `test_dash_valid_names_tile_with_missing_datasource` (Task 1).
- A datasource whose SQL fails in Snowflake (wrong column): that datasource's test fails with the Snowflake error and the other datasources are still run and reported. Test: `test_dash_valid_runs_every_datasource_after_one_fails` (Task 1).
- The `GET` temp folder must be removed even when the download or parsing fails, and a file absent from the workspace gives the same message as `workspace_file_exists`. Test: `test_dash_valid_missing_file_message_and_cleanup` (Task 1).
- An eval case whose agent run raises (API error, guard block bubbling up): `run_evals` records that case as failed with the error as its reason and goes on to the next case; the totals still count it. Test: `test_run_evals_records_error_and_continues` in `tests/stage7/test_run_evals.py` (Task 8).

---

### Task 1: Snowflake engine: dash_valid, streamlit_exists

**Files:**
- Modify: `snowflake/verifier/snowflake.py` (handlers, `RULE_HANDLERS`, module docstring)
- Test: `snowflake/tests/engine/test_snowflake_verifier.py` (and `fakes.py` if the fake connection needs `GET` support)

**Interfaces:**
- Produces `dash_valid`: fields `workspace` (`db.schema.name`), `path` (inside the workspace, e.g. `dashboards/orders.dash`), optional `min_tiles` (default 1). Steps, in order, each one a `TestResult`, stopping at the first failure of steps 1 to 3:
  1. Download with `GET 'snow://workspace/{workspace}/versions/head/{path}' 'file://{tmpdir}/'` through a module-level seam `_fetch_workspace_file(conn, workspace: str, path: str, dest: Path) -> Path | None` (returns the local file, or `None` when the workspace has no such file). `tmpdir` from `tempfile.TemporaryDirectory()`. Missing file message: the same text as `workspace_file_exists`.
  2. `json.loads`; a `JSONDecodeError` fails with `not valid JSON: line {lineno} column {colno}: {msg}`.
  3. Shape: `spec_version == 2`; `tabs` (list), `layout` (dict) and `datasources` (dict) present; total tiles across tabs `>= min_tiles`; every id in every tile's `datasources` list is a key of `datasources`. The failure names the first bad tile (`tile_id`) and the missing id, or the missing key.
  4. For each datasource with `type == "sql"`: run `SELECT * FROM ({sql}) LIMIT 1`; pass when it returns a row. A failure carries the Snowflake error or `returned no rows`; the loop goes on. A datasource whose SQL contains `{{` is reported as passed with the name suffix `(not run: uses filters)`.
- Produces `streamlit_exists`: fields `name` (`db.schema.name`), optional `main_file`, optional `runtime`, optional `query_warehouse`, optional `live_version: true`. Runs `SHOW STREAMLITS LIKE '{name}' IN SCHEMA {db.schema}` (miss: `_not_found` style message), then `DESCRIBE STREAMLIT {name}` and compares each given field case-insensitively with its column (check the column names in the docs: e.g. `main_file`, `runtime_name`, `query_warehouse`, and the live version column); `live_version: true` passes when that column is non-null. One `TestResult` per given field.
- [ ] **Step 1: Failing tests:** `test_dash_valid_passes_on_good_file`, `test_dash_valid_reports_bad_json_line`, `test_dash_valid_names_tile_with_missing_datasource`, `test_dash_valid_runs_every_datasource_after_one_fails`, `test_dash_valid_missing_file_message_and_cleanup`, `test_dash_valid_skips_templated_sql`, `test_dash_valid_min_tiles`, `test_streamlit_exists_matches_fields`, `test_streamlit_exists_missing_app`, `test_streamlit_exists_wrong_runtime_names_both_values`. Tests replace `_fetch_workspace_file` with `monkeypatch`.
- [ ] **Step 2:** `cd snowflake && uv run pytest tests/engine/test_snowflake_verifier.py`. Expected: the new tests FAIL.
- [ ] **Step 3:** Implement; read the `GET` and workspace docs (`docs.snowflake.com/en/user-guide/ui-snowsight/workspaces-sql`) for the exact path quoting and the downloaded file name.
- [ ] **Step 4:** `uv run pytest`. Expected: PASS. Commit `"Add dashboard and Streamlit rules to the Snowflake checker"`.

### Task 2: Snowflake Stage 11, Dashboards

**Files:**
- Create: `snowflake/lessons/stage11/{snowflake_dashboards,streamlit_in_snowflake,choosing_a_dashboard}.md` and `.html`; `snowflake/exercises/stage11/{orders.dash,push_dash.sql,orders_app.sql}` and `exercises/stage11/orders_app/{streamlit_app.py,environment.yml}`, all mirrored in `originals/`; hints; `quiz/stage11.yaml`; `setup/catch_up/stage11.sql`
- Modify: `snowflake/curriculum.yaml`, quiz-count test

Stage id `stage_11_dashboards`, title `Stage 11 — Dashboards`. SQL files start `USE ROLE ACCOUNTADMIN;` and `USE WAREHOUSE LEARN_WH;`.

| Exercise | Exercise file | Lesson | What the learner writes | Checks |
|---|---|---|---|---|
| `orders_dash` | `orders.dash` | snowflake_dashboards | The scaffold follows `revenue_pulse.dash` (`spec_version: 2`, `spec_revision: 5`, `version: 2`) and ships the tabs, tiles, layout and chart specs complete: a text header, `kpi-orders` (scorecard), `orders-by-month` (line chart), `orders-by-status` (table). The learner writes the three `datasources` entries (`ds-kpi-orders`: order count from `DBT_PROD.ORDERS`; `ds-orders-by-month`: `DATE_TRUNC('month', ORDER_DATE)` and count; `ds-orders-by-status`: status and count, plus number of customers from `DBT_PROD.CUSTOMER_ORDERS` joined on `CUSTOMER_ID`), each with `type: sql`, `columns` and `sql`. `push_dash.sql` ships complete: the live-version sequence from `stage0.sql`, `PUT file://exercises/stage11/orders.dash` into `dashboards/` of `COURSE_WS`, `COMMIT` | `run_file` `path: exercises/stage11/push_dash.sql`; `workspace_file_exists` `dashboards/orders.dash`; `dash_valid` workspace `LEARN_SNOWFLAKE.WORK.COURSE_WS` path `dashboards/orders.dash` `min_tiles: 4` |
| `orders_app` | `orders_app.sql` | streamlit_in_snowflake | `streamlit_app.py` (ships complete: `get_active_session()`, `st.metric` for orders, `st.bar_chart` by status over `DBT_PROD.ORDERS`) and `environment.yml` (ships complete). The learner writes `orders_app.sql`: `CREATE STAGE IF NOT EXISTS WORK.APPS`; `PUT` both files into `@WORK.APPS/orders_app/` (`AUTO_COMPRESS = FALSE OVERWRITE = TRUE`); `CREATE STREAMLIT IF NOT EXISTS WORK.ORDERS_APP FROM '@LEARN_SNOWFLAKE.WORK.APPS/orders_app' MAIN_FILE = 'streamlit_app.py' QUERY_WAREHOUSE = LEARN_WH RUNTIME_NAME = 'SYSTEM$WAREHOUSE_RUNTIME'`; `ALTER STREAMLIT WORK.ORDERS_APP ADD LIVE VERSION FROM LAST` (re-runnable: check the docs for what happens when a live version exists, and guard or reorder so a second run passes) | `run_file`; `stage_file_exists` `@LEARN_SNOWFLAKE.WORK.APPS` `orders_app/streamlit_app.py` and `orders_app/environment.yml`; `streamlit_exists` name `LEARN_SNOWFLAKE.WORK.ORDERS_APP` main_file `streamlit_app.py` runtime `SYSTEM$WAREHOUSE_RUNTIME` query_warehouse `LEARN_WH` live_version `true` |

- Before writing, read the docs and record: the `environment.yml` format and the Streamlit version the warehouse runtime supports; whether `CREATE STREAMLIT` accepts `IF NOT EXISTS` with `FROM`; whether a Streamlit can be created from a workspace folder instead of a stage (lesson mention only; the exercise uses the stage).
- Lessons cover: what a `.dash` file holds (tiles, datasources, layout, tabs, filters, hierarchies), building by hand vs with Cortex Code, creating and sharing an artifact (manual, ungraded, caller's rights), Streamlit in Snowflake runtimes (warehouse vs container, the 2026_06 default change, why trials use the warehouse runtime), owner's rights in Streamlit apps, `ADD LIVE VERSION`, credits (the app's warehouse runs while a viewer has it open), and when to pick a dashboard vs a Streamlit app vs an outside BI tool.
- `stage11.sql`: header says it needs the Stage 7 `DBT_PROD` marts (run `EXECUTE DBT PROJECT` or the scheduled task from Stage 7 first, the way `stage7.sql` tells the learner to run dbt); creates `APPS`, pushes the app files and creates `ORDERS_APP` as in hint 3; pushes the solved dashboard from a copy at `setup/catch_up/files/orders.dash` (not the learner's file) last.
- [ ] **Step 1:** Add items; `uv run pytest`. Expected: curriculum-file tests FAIL.
- [ ] **Step 2:** Write content, `stage11.sql` and the solved dashboard copy. Build HTML.
- [ ] **Step 3:** `uv run pytest`, `uv run snowflake-learn list`. Expected: PASS, Stage 11 listed. Commit `"Add Snowflake Stage 11: dashboards"`.

### Task 3: Snowflake Stage 12, Sharing and open formats

**Files:**
- Create: `snowflake/lessons/stage12/{secure_sharing,marketplace,iceberg_tables}.md` and `.html`; `snowflake/exercises/stage12/iceberg_orders.sql` and `originals/`; hints; `quiz/stage12.yaml`; `setup/catch_up/stage12.sql`
- Modify: `snowflake/curriculum.yaml`, quiz-count test

Stage id `stage_12_sharing`, title `Stage 12 — Sharing and open formats`.

| Exercise | Lesson | What the learner writes | Checks |
|---|---|---|---|
| `iceberg_orders` | iceberg_tables | `CREATE ICEBERG TABLE IF NOT EXISTS WORK.ORDERS_ICEBERG CATALOG = 'SNOWFLAKE' EXTERNAL_VOLUME = 'SNOWFLAKE_MANAGED' AS SELECT * FROM RAW.RAW_ORDERS` (if CTAS is not supported for this storage per the docs, create with columns then `INSERT ... SELECT` guarded so a re-run keeps 99 rows); last statement `SELECT COUNT(*) AS N FROM WORK.ORDERS_ICEBERG` | `run_file`; `object_exists` `ICEBERG TABLES` `ORDERS_ICEBERG` in `LEARN_SNOWFLAKE.WORK`; `object_property` on `SHOW ICEBERG TABLES` the column that names the external volume (check its name in the docs) = `SNOWFLAKE_MANAGED`; `query_value` count = `99` |

- Lessons cover: secure shares (providers, consumers, reader accounts, secure views, no data copied), what a trial can and cannot share (check the docs), listings and the Marketplace (get a free listing by hand, ungraded), Apache Iceberg (open table format, metadata and data files, catalogs), Snowflake storage vs external volumes, reading the table from another engine through Horizon Catalog (lesson only), storage costs.
- `stage12.sql`: builds `ORDERS_ICEBERG` with 99 rows, without `OR REPLACE`.
- [ ] **Step 1:** Add items; `uv run pytest`. Expected: FAIL.
- [ ] **Step 2:** Write content and `stage12.sql`. Build HTML.
- [ ] **Step 3:** `uv run pytest`. Expected: PASS. Commit `"Add Snowflake Stage 12: sharing and open formats"`.

### Task 4: Snowflake Stages 13 and 14, lessons only

**Files:**
- Create: `snowflake/lessons/stage13/{ai_sql_functions,cortex_search,semantic_views_analyst}.md` and `.html`; `snowflake/lessons/stage14/{git_workspaces,snow_cli_deploys,dcm_projects}.md` and `.html`; `quiz/stage13.yaml`, `quiz/stage14.yaml`; `setup/catch_up/stage13.sql`, `setup/catch_up/stage14.sql`
- Modify: `snowflake/curriculum.yaml`, quiz-count test, `snowflake/tests/engine/test_reset_and_catch_up.py` if it requires exercises per catch-up stage

Stage ids `stage_13_cortex_ai` (`Stage 13 — Cortex AI`) and `stage_14_as_code` (`Stage 14 — Snowflake as code`). Every lesson item carries `quiz:` like AI agents Stage 0. The site has no tag field, so each Stage 13 lesson says near the top that the feature needs a card on a trial and that the course only reads along.

- Stage 13 lessons cover: `AI_COMPLETE`, `AI_CLASSIFY`, `AI_EXTRACT` and their cost per token; Cortex Search services; semantic views over `DBT_PROD` marts and Cortex Analyst; the card requirement on trials. Example SQL uses course tables and is marked "read along, do not run on a trial without a card".
- Stage 14 lessons cover: Git-synced workspaces (connect `COURSE_WS`'s content to a Git repository), `snow` CLI deploys (`snow sql -f`, `snow streamlit deploy`, `snow dbt deploy`), DCM Projects (plan and deploy of declared objects); how the course's catch-up files are a hand-made version of the same idea.
- `stage13.sql` and `stage14.sql`: header comment saying the stage creates nothing, then `SELECT 1;`, because `catch-up N` needs a file per stage.
- [ ] **Step 1:** Add items; `uv run pytest`. Expected: FAIL.
- [ ] **Step 2:** Write content. Build HTML.
- [ ] **Step 3:** `uv run pytest`, `uv run snowflake-learn catch-up --help` unchanged. Expected: PASS. Commit `"Add Snowflake Stages 13 and 14: Cortex AI and Snowflake as code"`.

### Task 5: Snowflake Stage 11 to 14 drawings and README

Same as phase 4 Task 5: one drawing per lesson (12) plus `orders_dash` (the `.dash` JSON: tiles pointing at datasources, datasources running SQL on `DBT_PROD`) and `iceberg_orders` (Snowflake catalog, metadata files, data files in Snowflake storage, another engine reading through Horizon Catalog). Real names and numbers only. Open every PNG and fix before committing. README: stage rows for 11 to 14, the Streamlit warehouse runtime and why, the manual publishing steps, the `DBT_PROD` prerequisite for Stage 11, which stages are lessons only and why, `catch-up 12`. Commit `"Add Snowflake Stage 11-14 drawings"`.

### Task 6: Agent engine: at_least expectation

**Files:**
- Modify: `ai-agents/verifier/agent.py` (`_check_expectation` and its docstring)
- Test: `ai-agents/tests/engine/test_agent_verifier.py`

**Interfaces:**
- Produces `at_least`: a mapping; the result must be a dict and each `result[key]` must be a number (`int`, `float` or `Decimal`, not `bool`) `>=` the value. Failure: `expected {key} >= {value}, got {actual!r}` for the first failing key; a missing key reads `<missing>`.
- [ ] **Step 1: Failing tests:** `test_at_least_passes_when_equal_or_more`, `test_at_least_fails_with_actual_value`, `test_at_least_rejects_bool_and_missing`, `test_at_least_needs_a_dict`.
- [ ] **Step 2:** `cd ai-agents && uv run pytest tests/engine/test_agent_verifier.py`. Expected: FAIL.
- [ ] **Step 3:** Implement.
- [ ] **Step 4:** `uv run pytest`. Expected: PASS. Commit `"Add the at_least expectation to the agent checker"`.

### Task 7: AI agents Stage 6, Cortex Agents (lessons only)

**Files:**
- Create: `ai-agents/lessons/stage6/{cortex_agents,snowflake_intelligence}.md` and `.html`, `quiz/stage6.yaml`
- Modify: `ai-agents/curriculum.yaml`, quiz-count tests

Stage id `stage_6_cortex_agents`, title `Stage 6 — Cortex Agents`. Lesson items carry `quiz:`; each lesson says near the top that the feature needs a card on a trial. Lessons cover: what a Cortex Agent is (orchestration over Cortex Analyst and Cortex Search tools, `CREATE AGENT`, the agent run REST API), the same question answered by the hand-built Stage 3 to 5 agent and by a Cortex Agent (read-along code, no run), trade-offs (control, cost, governance, where the loop runs), Snowflake Intelligence as the chat front end for agents, and the card requirement. Check every API name and object in the docs.
- [ ] **Step 1:** Add items; `uv run pytest`. Expected: FAIL.
- [ ] **Step 2:** Write content. Build HTML.
- [ ] **Step 3:** `uv run pytest`. Expected: PASS. Commit `"Add AI agents Stage 6: Cortex Agents"`.

### Task 8: AI agents Stage 7, Evals

**Files:**
- Create: `ai-agents/lessons/stage7/{why_evals,grading_answers}.md` and `.html`, `exercises/stage7/{eval_set,grade,run_evals}.py` and `originals/`, `tests/stage7/test_{eval_set,grade,run_evals}.py`, `tests/engine/solutions/stage7/*.py`, hints, `quiz/stage7.yaml`
- Modify: `ai-agents/curriculum.yaml`, `tests/engine/test_fixed_tests.py`, quiz-count tests

**Interfaces:**
- Consumes: Task 6 `at_least`; the Stage 4 `check_sql`, `prepare` and `token_budget.run_agent` contracts (shipped ready-made inside each scaffold).
- Produces (copied ready-made into Stage 8 scaffolds): `build_cases(conn, cases) -> list[dict]`, `grade(answer, expected) -> dict`, `run_evals(client, conn, cases, agent) -> dict`, with the shapes below.

Stage id `stage_7_evals`, title `Stage 7 — Evals`. Self-contained scaffolds.

Exercise contracts (exact):
- `eval_set.py`: the learner writes `CASES: list[dict]`, at least 5 entries, each `{"id": str, "question": str, "sql": str}` about `LEARN_SNOWFLAKE.RAW`; ids unique; must include id `order_count` (`SELECT COUNT(*) FROM LEARN_SNOWFLAKE.RAW.RAW_ORDERS`) and id `completed_orders`. The learner writes `build_cases(conn, cases=CASES) -> list[dict]`: runs each `sql` (after `check_sql`; a blocked one raises `ValueError` naming the case id), and returns the cases with `"expected"` set to the first column of the first row, converted with `_json_value`. Ready-made `summary(conn) -> dict` returns `{"cases": len(built), "order_count": <expected of order_count>}`. Live: `with: [snowflake]`, `call: exercises.stage7.eval_set:summary`, `expect: {equals: {order_count: 99}, at_least: {cases: 5}}`.
- `grade.py`: the learner writes `grade(answer: str, expected) -> dict` returning `{"passed": bool, "reason": str}`. Numbers: when `expected` is a number, pull every number out of `answer` (allow thousands separators `1,234`, decimals, a leading minus) and pass when any is within 1% of `expected` or within 0.01 absolute. Text: when `expected` is a string, pass when it appears in `answer` ignoring case. `None` expected or empty answer fails with a reason. Fixed only, no live check (no API, no Snowflake).
- `run_evals.py`: the learner writes `run_evals(client, conn, cases: list[dict], agent=run_agent) -> dict` returning `{"passed": int, "total": int, "pass_rate": float, "results": list[dict]}`; each result `{"id", "question", "expected", "answer", "passed", "reason"}`. Calls `agent(client, conn, case["question"])` and grades `result["answer"]` with the shipped `grade`; an agent exception makes that case fail with `reason` = `error: {type}: {message}` and the loop goes on; `pass_rate` = `passed / total` (0.0 for no cases). The scaffold ships `run_agent` (the Stage 4 token-budget agent with the guard and `prepare`), `grade`, three ready-made cases (`order_count`, `completed_orders`, `credit_card_total` in dollars) and `run_default(client, conn) -> dict` that builds the cases and calls `run_evals`. Live: `with: [client, snowflake]`, `call: exercises.stage7.run_evals:run_default`, `expect: {keys: [passed, total, results], at_least: {passed: 2}}`.
- Fixed tests: `eval_set` with `fake_conn` (shape, unique ids, the two required ids, blocked SQL raises naming the case, `expected` from the first cell); `grade` table of cases (`"There are 99 orders."` vs 99 passes, `"1,234.5"` vs 1234.5 passes, `"98"` vs 99 fails, `"completed"` vs `"Completed"` passes, `None` fails); `run_evals` with a stub agent (counts, `pass_rate`, `test_run_evals_records_error_and_continues`, the agent receives the question unchanged).
- Lessons: why evals (non-determinism, regression after a prompt change), ground truth from SQL instead of hand-written answers, grading choices (exact, numeric tolerance, LLM-as-judge as a lesson only), reading a failure, cost of a run (a cost note for `run_evals`: 3 agent runs on `claude-haiku-5-5`).
- [ ] **Step 1:** Add items and fixed-test cases (solutions pass, scaffolds fail). Run. Expected: FAIL.
- [ ] **Step 2:** Write content. Build HTML.
- [ ] **Step 3:** `uv run pytest`. Expected: PASS. Commit `"Add AI agents Stage 7: evals"`.

### Task 9: AI agents Stage 8, Capstone

**Files:**
- Create: `ai-agents/lessons/stage8/capstone_brief.md` and `.html`, `exercises/stage8/{analyst_agent,analyst_eval}.py` and `originals/`, `tests/stage8/test_{analyst_agent,analyst_eval}.py`, `tests/engine/solutions/stage8/*.py`, hints, `quiz/stage8.yaml`
- Modify: `ai-agents/curriculum.yaml`, `tests/engine/test_fixed_tests.py`, quiz-count tests

**Interfaces:**
- Consumes: Task 8 `build_cases`, `grade`, `run_evals` (ready-made copies in `analyst_eval.py`); Stage 4 `check_sql` and `prepare` (ready-made in `analyst_agent.py`).

Stage id `stage_8_capstone`, title `Stage 8 — Capstone`.

Exercise contracts (exact):
- `analyst_agent.py`: the learner writes `schema_context(conn) -> str`: one line per table in `LEARN_SNOWFLAKE.RAW` with its columns and types, read from `LEARN_SNOWFLAKE.INFORMATION_SCHEMA.COLUMNS`, ordered by table then ordinal position. The learner writes `answer(client, conn, question: str, max_turns: int = 8, max_total_tokens: int = 20000) -> dict` returning `{"answer": str, "sql": list[str], "turns": int, "stop": str, "tokens": int}`: calls `prepare(conn)` once; the system prompt includes `schema_context(conn)` and says amounts are in cents; tools `run_sql` and `describe_table`; every `run_sql` goes through `check_sql` (blocked SQL becomes a `tool_result` with `is_error: True`); `sql` lists every statement the agent ran, in order, including blocked ones; stop values `end_turn`, `max_turns`, `budget` as in Stage 3 and 4. `if __name__ == "__main__":` reads questions from stdin in a loop and prints each answer and its SQL (lesson shows it; not checked). Live: `with: [client, snowflake]`, `args: ["What is the total credit card payment amount in dollars?"]`, `call: exercises.stage8.analyst_agent:answer`, `expect: {contains: {answer: "871"}, equals: {stop: end_turn}}`.
- `analyst_eval.py`: the learner writes `CASES` (at least 5, all about `RAW`, at least one joining two tables) and `evaluate(client, conn) -> dict` that builds the cases and runs `run_evals` with `agent=` a wrapper around the learner's `analyst_agent.answer`, returning the `run_evals` dict. Live: `with: [client, snowflake]`, `call: exercises.stage8.analyst_eval:evaluate`, `expect: {at_least: {passed: 4, total: 5}}`.
- Fixed tests: `schema_context` with `fake_conn` rows (format, order); `answer` with `fake_client` and `fake_conn` (`prepare` once, schema in the system prompt, `sql` order includes a blocked statement, stop rules, token budget); `analyst_eval` shape of `CASES` (count, unique ids, one join) and `evaluate` with a stub agent passed through.
- Lesson: the brief (a data analyst agent end to end: context, tools, guardrails, evals), what each earlier stage contributes, how to extend it (MCP server from Stage 5, Cortex Agent from Stage 6), cost of the two live checks.
- [ ] **Step 1:** Add items and fixed-test cases (solutions pass, scaffolds fail). Run. Expected: FAIL.
- [ ] **Step 2:** Write content. Build HTML.
- [ ] **Step 3:** `uv run pytest`. Expected: PASS. Commit `"Add AI agents Stage 8: capstone"`.

### Task 10: AI agents Stage 6 to 8 drawings and README

One drawing per lesson (5) plus `run_evals` (cases with SQL ground truth, the agent, the grader, the pass count) and `analyst_agent` (schema context, guard, read-only session, budget, tools inside the loop). README: stage rows for 6 to 8, which live checks touch Snowflake and the API, the cost of the Stage 7 and 8 live checks, the `RAW`-only scope and why, the Stage 4 prerequisite. Commit `"Add AI agents Stage 6-8 drawings"`.

### Task 11: Site counts

Same as phase 4 Task 9, deriving every count from the two `curriculum.yaml` files (expected after this phase: Snowflake 15 stages, 49 lessons, 52 exercises; AI agents 9 stages, 22 lessons, 21 exercises). Update `build.py`, both `courses=` lists in `assets/draw.py`, the root `README.md`, `course.md`, the root `curriculum.yaml` and `index.html` via `uv run build.py`; re-render the hero and og images (see commit `8dd8071`). Commit `"Update the site for Snowflake Stages 11-14 and AI agents Stages 6-8"`.

### Task 12: Live smoke test (manual, for the user)

Phase 1 to 4 smoke tests, plus: `catch-up 12` on a fresh trial (after running dbt for `DBT_PROD`); every Stage 11 and 12 exercise from hint 3, each run twice; open `ORDERS_APP` and the dashboard in Snowsight and publish the dashboard by hand; AI agents Stages 7 and 8 with a real key. Record fixes in commits naming the exercise.
