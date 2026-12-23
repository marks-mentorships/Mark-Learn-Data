# Comic brief: "ci/cd for data, drawn"

A 48-page comic for the course "CI/CD". It is one comic in a series. The first one,
"the analytics stack, drawn", lives in `comics/analytics-stack/`. This one keeps its format, its
cast and its company.

The format is a picture-book comic: portrait pages, one panel per page, a big narration line at the
top, stick people talking in speech bubbles, lots of white space, one beat per page. The drawing
style is Mark's own (the `draw-like-me` kit): ink on white, rough.js, Architects Daughter
handwriting, a violet highlighter and one blue accent.

Take the format only. Do not copy any other comic's characters, setting, jokes or wording.

You do not need to read the course. Everything a page shows is in this file. Copy commands, code and
output exactly, do not improvise. "What was checked" at the end of "Sample data" says where each
output comes from.

## Files

- Page scripts: `comics/cicd/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/cicd/src/2-03-test-the-edges.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
  Use exactly the file names in the page list.
- Each script writes `comics/cicd/images/<same name>.png`. The PDF binds the PNGs in file-name
  order, so `images/` must hold only pages.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/cicd/images/2-03-test-the-edges.png
// kit: tools/comic-kit.js
// Reader gets: <the sentence from the page list>
```

- Render only your own files, from the top of the repo, with Node 22 (the default `node` is 18, which
  Playwright refuses):

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/cicd/src/2-*.js
```

  The npm packages are already installed in this worktree's `tools/`. Do not run npm again.
  Never run `tools/render.mjs` with no arguments: that re-renders every deck slide and every comic.

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is
  `comics/analytics-stack/images/0-02-cast.png`). Read it, never edit it.

## Helpers

From `tools/render.mjs` (see `tools/README.md`): `rect ell line curve arrow highlight text
signature person lines cyl frame`, colours `INK GREY BLUE VIOLET`, canvas size `W H`.

- `frame(x,y,w,h,'terminal',title)` draws a terminal window and returns the y where its content starts.
  `'editor'` draws a file, `'browser'` a web page.
- `lines(arr,x,y,size,lh)` prints several lines of code or output. Leading spaces are kept.
- `cyl(x,y,w,h)` draws a storage cylinder.
- `person(x, gy, {s, pose, mood, look})`: pose `rest`, `wave`, `think` or `point` (with `to:[x,y]`),
  mood `happy`, `neutral` or `unsure`, look `-1` or `1`.

From `tools/comic-kit.js` (read it, it is short):

| Helper | Use |
| --- | --- |
| `cCaption(s, y, {size, maxW})` | Narration at the top of the page. Wraps by itself. Returns the y below it. |
| `cBubble(s, cx, cy, {to, size, maxW, think})` | Speech bubble with a tail to `to`. `think:true` for a thought. |
| `cLabel(s, x, y, {side})` | A short dash and a name next to a person: `cLabel('an', x, y)`. |
| `cChapter(label, title, sub)` | The top of a chapter opener page. Returns the y below it. |
| `cWrap(s, maxW, size)` | The wrapping the others use, for your own multi-line text. |

Do not redeclare any helper or kit name in a page (it throws "already declared"). Do not edit
`render.mjs`, `comic-kit.js`, this brief, or another chapter's files. If you need a small helper,
declare it inside your page with a name nobody else uses. Browser globals clash too: never declare
`top`, `window`, `document` or `location`.

## Page rules

1. 1500x2000. One beat per page. Most pages: a caption at the top (1 to 3 lines, size 60 to 70),
   a scene with one to three people, and one to three speech bubbles.
2. People only via `person()`. Typical scale `s` 0.6 to 0.85, ground line `gy` about 1550 to 1800.
   The figure's hair top is at `gy-790*s`; point bubble tails there. On pages with a big window,
   `s` 0.55 and `gy` about 1880 is fine.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case. Code, commands, file names, error messages and anything a
   tool prints keep their real casing. Smallest text 38px. Captions 60 to 70px, bubbles 44 to 52px,
   code and terminal text 38 to 46px.
6. Real data on screens and papers. The commands, file names, rows and output must match this brief.
7. One violet `highlight()` per page at most, behind the thing that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). Chapter
   openers already use the violet swipe inside `cChapter`, so add no other there.
8. No logos: write a tool name by hand in a rough box.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is exactly 11 pages: an opener page (`cChapter`, then a small doodle), 9 story pages,
    and a last page "what an learned" that recaps the chapter in 5 short lines.

Extra rules for this comic, because most pages show code:

11. The prompt is a plain `$ ` in front of what the person types. Lines without `$` are what the tool
    prints. On terminal pages the tools are already installed and switched on, so an types
    `ruff check .`. In a workflow file it is `uv run ruff check .`. Both are right. Do not mix them up.
12. The handwriting font is not monospaced. Indent YAML and Python with leading spaces inside one
    `lines()` call, two (YAML) or four (Python) per level, but place table columns with one `text()`
    call per cell at a fixed x.
13. No code line for a page in this brief is longer than 66 characters. At 38px that is about 1250px wide.
    Keep the line breaks as they are here. Where a line of `...` stands, text was left out: draw the `...`.
14. `${{ ... }}` goes in a normal quoted JS string (`'...'` or `"..."`), never in backticks: JS would
    try to fill it in. The same is true for `$VERSION` style names next to `{`.
15. Escape backslashes and inner quotes in JS strings. Then compare the PNG with this brief character
    by character: one wrong quote, dash or space makes code false. Code uses straight quotes; captions
    and bubbles may use `\u2019`.
16. Draw ticks and crosses with `curve` and `line`, not with emoji. "Green" and "red" are drawn as a tick
    in a circle and a cross in a circle, in ink. There is no green or red colour in this comic.
17. dbt starts each output line with the time and fills it with a long row of dots. This brief leaves the
    time out and writes the dots as ` ... `. Copy it that way.
18. an, tuan, linh, hoa and bao are lowercase in captions and bubbles. Never write "he" or "she" for any
    of them: use the name, or "they".
19. Do not name or draw any company, tool or repo that is not in this brief.

## Story

**When.** After the four chapters of the analytics stack comic. The company has grown, and hoa and bao
have joined. an knows the terminal, git, SQL and Python. The clean-up code, the tests and the dbt project
that builds the tables now live in one repo, called `stays`. Nothing checks that repo. A change goes in
when somebody thinks it looks fine.

In the git comic of this series an wrote one small workflow for the report queries. `stays` is a different
repo. When this comic starts it has no hooks, no workflow and no rules on `main`. A reader who has not
seen any other comic must be able to follow every page.

**The cast.** All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | In this comic |
| --- | --- | --- |
| an | analyst | The main character. On almost every page. Breaks a table, then builds the checks one by one. |
| tuan | engineer | Built the app. The calm guide. Reviews an's pull requests. Short, dry sentences. |
| linh | founder | Reads the revenue table every Monday. Not technical. Pages 1-02, 4-04, 4-06, 4-10 and the end. |
| hoa | marketing lead | Counts revenue as paid bookings. The cast page, page 2-04 and the end. |
| bao | sales lead | Counts pending bookings too, and asks for a new column. Pages 2-04, 3-09, 4-10 and the end. |

**The arc.** Each chapter stands alone, and each picks up where the last one ended.

1. *catch it on your laptop* (course stages 0 to 2). On Friday an renames a column. On Monday the build
   stops, and linh reads an old revenue table. an learns what CI and CD are, reads exit codes, and sets up
   ruff, sqlfluff and pre-commit hooks. It ends when an finds out that anybody can skip a hook.
2. *let a clean machine check it* (stages 3 and 4). an writes tests that can fail, then a workflow, so that
   GitHub runs every check on a fresh machine. It ends when an finds a check that can never turn red.
3. *check the data too* (stages 5 to 7). The one job becomes several. an hands over files and secrets safely,
   runs the workflow on a laptop with act, and lets `dbt build` check the data itself. It ends with bao's new
   column, `paid_nights`, green on pull request 12.
4. *ship it safely* (stages 8 and 9). Pull request 12 is green, but green is only advice. an adds rules for `main`,
   a version number, a tag, and a deploy that can fail without anybody noticing. Version 1.4.0 goes live.

Epilogue: another Friday, the same rename. This time it stops on the pull request.

**The change that runs through chapters 3 and 4.** Pull request 12, by an: "Add paid_nights to city_revenue".
It stays open from page 3-09 until page 4-09. `main` holds version 1.3.0 until then. On page 4-04 the same
pull request also gets the version number 1.4.0 and a changelog line.

## Sample data

The app's bookings are the same as in the first comic: user 5 books listing 2, booking 44, made on 2020-01-04.
In this repo booking 44 runs from 2020-01-12 to 2020-01-17 (5 nights) and is paid. Listing 2 is in Da Nang and
its price is written `12,5` in the city sheet.

### Block A: the repo at the start

```
stays/
  stays/          python that cleans raw values
  tests/          pytest tests
  warehouse/      a dbt project, on DuckDB
  scripts/        small helpers
  pyproject.toml
  uv.lock
```

`warehouse/` holds seeds (raw CSV files), staging models and two final tables. The path through it:
`raw_bookings` to `stg_bookings` to `fct_bookings` to `city_revenue`, and
`raw_listings` to `stg_listings` to `fct_bookings`. 24 listings, 400 bookings, 4 cities.

dbt, for a reader who has never met it: a **model** is a SQL file that dbt turns into a table or a view.
A **data test** is a query that looks for bad rows. `dbt build` builds the models and runs the tests, in order.

### Block B: the rename (pages 1-02 and 5-01)

In `stg_bookings.sql` an changes the line `status,` to `status as booking_status,`.
`fct_bookings.sql` still says `bookings.status`. On page 1-02 `dbt build` ends like this:

```
[ERROR]: in model fct_bookings
  Binder Error: Values list "bookings" does not have
  a column named "status"
...
Done. PASS=13 WARN=0 ERROR=1 SKIP=7 NO-OP=0 REUSED=0 TOTAL=21
```

`city_revenue` comes after `fct_bookings`, so dbt skips it. The table from the last good build stays.
Page 5-01 needs only the `Binder Error` line.

### Block C: four checks and their exit codes (page 1-04)

A copy of the repo with two mistakes planted: an unused import, and listing 7 in a city called `Sapa Town`.

| Command | Checks | Exit code |
| --- | --- | --- |
| `ruff check .` | python style | 1 |
| `pytest -q` | python results | 0 |
| `sqlfluff lint warehouse/models` | SQL style | 0 |
| `dbt build` | the data | 1 |

### Block D: ruff (pages 1-05 and 1-06)

`stays/extra.py`:

```python
import os


def add_tag(tag, tags=[]):
    tags.append(tag)
    return tags
```

`$ ruff check --output-format concise stays/extra.py` prints (the B006 line is broken for the page):

```
stays/extra.py:1:8: F401 [*] `os` imported but unused
stays/extra.py:4:23: B006 Do not use mutable data structures
for parameter defaults
Found 2 errors.
...
```

`$ ruff check --fix stays/extra.py` removes the import and ends with
`Found 2 errors (1 fixed, 1 remaining).` The rest is for a person: B006 is a real bug, because every call shares one list.

Format. `stays/messy.py` before and after `ruff format stays/messy.py`:

```python
def total(prices):
    return sum( prices )/len(prices)
```

```python
def total(prices):
    return sum(prices) / len(prices)
```

`ruff format --check stays/messy.py` changes nothing and ends with exit code 1 on the first version. `ruff format` prints
`1 file reformatted`.

The rules, in `pyproject.toml`:

```toml
[tool.ruff]
line-length = 88
target-version = "py312"

[tool.ruff.lint]
select = ["E", "F", "I", "B", "UP"]
```

### Block E: sqlfluff (page 1-07)

`warehouse/models/marts/extra.sql` before, and after `sqlfluff fix`:

```sql
SELECT city, revenue from {{ ref('city_revenue') }}
```

```sql
select
    city,
    revenue
from {{ ref('city_revenue') }}
```

`$ sqlfluff lint warehouse/models/marts/extra.sql` prints, among other lines:

```
L:   1 | P:   1 | CP01 | Keywords must be lower case.
```

The start of `.sqlfluff`:

```ini
[sqlfluff]
dialect = duckdb
templater = jinja
max_line_length = 88
```

### Block F: hooks (pages 1-08 to 1-10)

`.pre-commit-config.yaml` on page 1-08:

```yaml
repos:
  - repo: local
    hooks:
      - id: ruff-check
        name: ruff check
        entry: ruff check --force-exclude
        language: unsupported
        types: [python]
```

`language: unsupported` is correct. It is the current name for "use the tool that is already installed".
Do not "fix" it.

`$ git commit -m "Add wave"`, with an unused import in `stays/wave.py`:

```
ruff check ... Failed
- hook id: ruff-check
- exit code: 1
F401 [*] `sys` imported but unused
```

After `ruff check --fix stays/wave.py` and `git add stays/wave.py`, the same commit prints `ruff check ... Passed`.

On page 1-09 an adds two published repos. The local hook stays in the file, but the page leaves it out:

```yaml
repos:
  - repo: https://github.com/pre-commit/pre-commit-hooks
    rev: v6.0.0
    hooks:
      - id: check-added-large-files
  - repo: https://github.com/sqlfluff/sqlfluff
    rev: 4.6.1
    hooks:
      - id: sqlfluff-lint
        files: ^warehouse/models/
```

`v6.0.0` has a `v` and `4.6.1` has none. Both are right: each project names its own tags.

`$ git commit -m "Add export"` with a 700 KB CSV:

```
check for added large files ... Failed
- hook id: check-added-large-files
- exit code: 1
seeds_big.csv (701 KB) exceeds 500 KB.
```

`$ git commit --no-verify -m "Add export"` runs no hook. The file goes in.

### Block G: the tests (pages 2-02 to 2-05)

The function, in `stays/clean.py`:

```python
def count_nights(check_in: date, check_out: date) -> int:
    nights = (check_out - check_in).days
    if nights < 1:
        raise ValueError("check_out must be after check_in")
    return nights
```

Two tests for booking 44 (`tests/test_nights.py`). On the page, break the long lines after `count_nights(`:

```python
def test_weak():
    assert count_nights(
        date(2020, 1, 12), date(2020, 1, 17)) > 0

def test_sharp():
    assert count_nights(
        date(2020, 1, 12), date(2020, 1, 17)) == 5
```

With `+ 1` planted after `.days`, `$ pytest -q tests/test_nights.py` prints:

```
.F
...
E       assert 6 == 5
...
1 failed, 1 passed in 0.01s
```

A table of cases (`tests/test_city.py`):

```python
@pytest.mark.parametrize(
    ("raw", "expected"),
    [
        ("Hanio", "Hanoi"),
        (" hoi an ", "Hoi An"),
        ("DANANG", "Da Nang"),
        ("sa pa", "Sa Pa"),
    ],
)
def test_clean_city(raw, expected):
    assert clean_city(raw) == expected
```

A call that must be refused:

```python
def test_same_day_is_refused():
    with pytest.raises(ValueError):
        count_nights(date(2020, 1, 12), date(2020, 1, 12))
```

The query test (`tests/test_total.py`). Its tiny table: `100 paid`, `50 paid`, `70 pending`. The query is
`select sum(amount) as revenue from bookings where status = 'paid'`. The answer is 150. A query that also counts
pending rows gives 220, and the test fails with `assert [(220,)] == [(150,)]`.

The slow test:

```python
@pytest.mark.slow
def test_reads_every_booking():
```

Settings in `pyproject.toml`:

```toml
markers = ["slow: reads every booking, runs on main only"]
addopts = ["--strict-markers", "-m", "not slow"]
```

| Command | Last line |
| --- | --- |
| `pytest -q` | `9 passed, 1 deselected in 0.07s` |
| `pytest -q -m slow` | `1 passed, 9 deselected in 0.04s` |

### Block H: the first workflow, `.github/workflows/ci.yml` (pages 2-06 to 2-09)

```yaml
name: CI
on:
  pull_request:
  push:
    branches: [main]

jobs:
  check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: astral-sh/setup-uv@v10.4.2
      - run: uv sync --locked
      - run: uv run ruff check .
      - run: uv run ruff format --check .
      - run: uv run sqlfluff lint warehouse/models
      - run: uv run pytest
```

Write `setup-uv@v10.4.2` in full. A tag `v10` does not exist.

With `runs_on` typed instead of `runs-on` in line 9, `$ actionlint` prints two messages. This is the second,
broken for the page:

```
.github/workflows/ci.yml:9:5:
unexpected key "runs_on" for "job" section.
...
```

When the file is right, actionlint prints nothing.

### Block I: checks that cannot fail (page 2-10)

The same failing test run, four ways to write the step:

| In the step | Exit code of the step |
| --- | --- |
| `run: uv run pytest` | 1 |
| `run: uv run pytest \|\| true` | 0 |
| `run: uv run pytest \| tee test-report.txt` | 0 |
| the same pipe, with `shell: bash` | 1 |

(In the table above `\|` means a plain `|`. Draw `|` and `||`.) `tee` shows the text and also saves it to a file.
A pipe returns the exit code of its last command. `shell: bash` makes GitHub switch on `pipefail`, which counts every command in the pipe.

### Block J: several jobs (pages 3-02 and 3-03)

```yaml
jobs:
  lint:
    ...
  test:
    ...
  warehouse:
    needs: [lint, test]
    ...
```

With an unused import in the repo: `lint` failure, `test` success, `warehouse` skipped.

The matrix:

```yaml
  test:
    runs-on: ubuntu-latest
    strategy:
      fail-fast: false
      matrix:
        python-version: ["3.12", "3.13"]
    steps:
      - uses: actions/checkout@v7
      - uses: astral-sh/setup-uv@v10.4.2
        with:
          python-version: ${{ matrix.python-version }}
      ...
```

The checks are called `test (3.12)` and `test (3.13)`.

### Block K: cache, artifact, secret (pages 3-04 and 3-05)

Cache key: `pre-commit-${{ runner.os }}-${{ hashFiles('.pre-commit-config.yaml') }}` is too long for a page.
Draw the finished key instead: `pre-commit-Linux-9b24041d...`

Artifact, between two jobs:

```yaml
      - uses: actions/upload-artifact@v7
        with:
          name: warehouse
          path: warehouse/stays.duckdb
```

```yaml
      - uses: actions/download-artifact@v8
        with:
          name: warehouse
          path: warehouse
```

Secret, for one step:

```yaml
      - name: Check the API token
        if: github.event_name == 'push'
        env:
          BOOKING_API_TOKEN: ${{ secrets.BOOKING_API_TOKEN }}
        run: uv run python scripts/check_api.py
```

Never draw a value for the token.

### Block L: act (page 3-06)

act 0.2.99, with Docker. an broke `parse_price` so that it can no longer read `12,5`. Some lines of the output, with
act's emoji and the long error text left out:

```
$ act pull_request --trust-project-actrc
[CI/lint  ]   | All checks passed!
[CI/test-1]   | FAILED tests/test_clean.py::
[CI/test-1]   |   test_parse_price_reads_decimal_comma
[CI/test-1]   | 1 failed, 8 passed, 1 deselected
[CI/lint  ] Job succeeded
[CI/test-1] Job failed
Error: Job 'test' failed
```

`test-1` is the first Python version of the matrix. The flag `--trust-project-actrc` must be there: the repo has a small
settings file for act, and act reads all of it only when you say you trust it.

### Block M: dbt in CI (pages 3-07 to 3-10)

The data test on the city, in `staging.yml`:

```yaml
  - name: stg_listings
    columns:
      - name: city
        data_tests:
          - accepted_values:
              arguments:
                values: [Hanoi, Hoi An, Da Nang, Sa Pa]
```

Listing 7 is written `Sapa Town`. `$ dbt build --target ci` (the name of the test is cut for the page):

```
FAIL 1 accepted_values_stg_listings_city ... [FAIL 1]
SKIP relation ci.fct_bookings ... [SKIP]
SKIP relation ci.city_revenue ... [SKIP]
...
Done. PASS=12 WARN=0 ERROR=1 SKIP=8 NO-OP=0 REUSED=0 TOTAL=21
```

Page 3-08. Booking 44 points to listing 99, which does not exist. `fct_bookings` joins bookings to listings with an
`inner join`, so the row drops out, and every test is green: `PASS=21 ... ERROR=0`. The test that finds it goes on
`stg_bookings`, before the join:

```yaml
  - name: stg_bookings
    columns:
      - name: listing_id
        data_tests:
          - relationships:
              arguments:
                to: ref('stg_listings')
                field: listing_id
```

From here on the project has 22 parts, not 21.

Page 3-09. The target `ci` in `profiles.yml`:

```yaml
ci:
  type: duckdb
  schema: "{{ env_var('DBT_SCHEMA', 'ci') }}"
```

(`path` and `threads` are left out.) `$ DBT_SCHEMA=pr_12 dbt build --target ci` prints, among other lines:

```
OK created sql table model pr_12.city_revenue ... [OK 4]
...
Done. PASS=22 WARN=0 ERROR=0 SKIP=0 NO-OP=0 REUSED=0 TOTAL=22
```

Page 3-10. The change in pull request 12 is one new line in `city_revenue.sql`:

```sql
select
    city,
    count(*) as paid_bookings,
    sum(nights) as paid_nights,
    sum(amount) as revenue
from {{ ref('fct_bookings') }}
where status = 'paid'
group by city
```

The command, and the end of its output:

```
$ DBT_SCHEMA=pr_12 dbt build --target ci \
    --select state:modified+ --defer --state ../prod-state
OK created sql table model pr_12.city_revenue ... [OK 4]
PASS not_null_city_revenue_city ... [PASS]
PASS unique_city_revenue_city ... [PASS]
Done. PASS=3 WARN=0 ERROR=0 SKIP=0 NO-OP=0 REUSED=0 TOTAL=3
```

`prod-state` holds `manifest.json`, dbt's description of the last production build. `city_revenue` reads
`prod.fct_bookings`, because `fct_bookings` did not change.

### Block N: `city_revenue` after a good build

| city | paid_bookings | paid_nights | revenue |
| --- | --- | --- | --- |
| Da Nang | 67 | 245 | 6849.50 |
| Hanoi | 72 | 281 | 4803.00 |
| Hoi An | 72 | 245 | 6507.50 |
| Sa Pa | 72 | 257 | 8268.00 |

Total revenue 26428.00. The column `paid_nights` exists only from version 1.4.0 on. Do not use the
revenue numbers of the first comic (1.20M and 1.35M) here.

### Block O: rules for main and the gate job (pages 4-02 and 4-03)

The ruleset, as a list for the page: "changes come by pull request", "1 approval", "check `ci-ok` must be green",
"branch must be up to date", "no force push", "no deleting main".

The gate, at the end of `ci.yml`:

```yaml
  ci-ok:
    needs: [lint, test, warehouse]
    if: always()
    runs-on: ubuntu-latest
    steps:
      - run: |
          test "${{ needs.lint.result }}" = success
          test "${{ needs.test.result }}" = success
          test "${{ needs.warehouse.result }}" = success
```

The checks list of a green pull request: `lint`, `test (3.12)`, `test (3.13)`, `warehouse`, `ci-ok`.

### Block P: versions, changelog, tag (pages 4-04 and 4-05)

| Raise | When | From 1.3.0 |
| --- | --- | --- |
| major | readers must change something: a column is renamed or removed | 2.0.0 |
| minor | something new, old things still work | 1.4.0 |
| patch | a fix, nothing new | 1.3.1 |

```
$ uv version 1.4.0
stays 1.3.0 => 1.4.0
```

`CHANGELOG.md`:

```markdown
## 1.4.0

- Add the `paid_nights` column to `city_revenue`.

## 1.3.0

- Add the `city_revenue` model.
```

The tag for the version that is on `main` today:

```
$ git tag -a v1.3.0 -m "Release 1.3.0"
$ git log --oneline --decorate -1
5d941f5 (HEAD -> main, tag: v1.3.0) Test listings before the join
$ git push origin v1.3.0
```

`release.yml` starts on `push` with `tags: ["v*"]`. Its check step and its last step:

```yaml
      - run: test "$GITHUB_REF_NAME" = "v$(uv version --short)"
      ...
      - run: gh release create "$GITHUB_REF_NAME" --verify-tag ...
```

### Block Q: the deploy (pages 4-06 to 4-10)

```
site/
  current  ->  releases/1.3.0
  releases/
    .new/
      stays.duckdb
    1.3.0/
      stays.duckdb
```

Readers always open `site/current/stays.duckdb`. `current` is a link.

The smoke test on a good file, and on a file where every paid booking became pending:

```
$ python scripts/smoke_test.py site/releases/.new/stays.duckdb
4 cities, revenue 26428.00
```

```
$ python scripts/smoke_test.py site/releases/.new/stays.duckdb
0 cities, revenue 0.00
smoke test failed: city_revenue is empty
```

In the second case `dbt build` was all green: `Done. PASS=22 WARN=0 ERROR=0 ... TOTAL=22`. `pending` is an allowed status, so no data test complains.

`scripts/deploy.sh`:

```bash
set -euo pipefail

release="$DEPLOY_DIR/releases/$VERSION"
new="$DEPLOY_DIR/releases/.new"
rm -rf "$new"
mkdir -p "$new"

cd warehouse
STAYS_DB="$new/stays.duckdb" dbt build --target prod
cd ..

python scripts/smoke_test.py "$new/stays.duckdb"
mkdir -p "$release"
mv "$new/stays.duckdb" "$release/stays.duckdb"
ln -sfn "$release" "$DEPLOY_DIR/current"

echo "deployed $VERSION"
```

On the bad data, for `VERSION=1.4.0`:

| | last line printed | exit code | `current` points to |
| --- | --- | --- | --- |
| without `set -euo pipefail` | `deployed 1.4.0` | 0 | 1.4.0, which is empty |
| with it | `smoke test failed: city_revenue is empty` | 1 | 1.3.0, still good |

The deploy job in `deploy.yml`. The same file has a job `check` that runs the tests first. `...` stands for the
steps, which run `scripts/deploy.sh`:

```yaml
  deploy:
    needs: check
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    environment: production
    concurrency:
      group: deploy-production
      cancel-in-progress: false
    ...
```

Going back:

```
$ ln -sfn "$DEPLOY_DIR/releases/1.3.0" "$DEPLOY_DIR/current"
```

### What was checked

Pages may not show output that is not in this file.

- Run for this brief in a copy of the course's practice repo, on a Mac: blocks B, C, D, E, G, I, L, M, N and Q, the local hook in F,
  the actionlint messages in H, the job results in J (with act), and the version and tag output in P.
  Versions: ruff 0.17.8, sqlfluff 4.6.1, pytest 9.2.0, pre-commit 4.7.0, dbt 1.12.8 with DuckDB, actionlint 1.7.12, act 0.2.99.
- Copied from the course, not run again: the large-file hook and `--no-verify` in F, the cache key in K, and everything that happens on GitHub itself
  (pull request pages, required checks, secrets, artifacts, environments, releases, the queue of deploys). The course read those in GitHub's documentation in December 2026.

## Page list

48 pages: 2 front, 4 x 11 chapter pages, 2 epilogue. "Accent" says where the one violet swipe and
the optional blue mark go. Where a page says "block G", copy from that block in "Sample data".

### Front matter

#### `0-01-cover.js`

- **Reader gets:** this is a comic about ci/cd: checks stand between a change and the people who read the data.
- **Caption:** no `cCaption`. Title by hand, about 120px: "ci/cd for data," and "drawn". Under it in grey: "a comic in four chapters".
- **People:** an (label "an"), bottom left, pose `point` at the card, mood happy.
- **Draw:** a road from left to right across the middle. On it a card "my change". Along the road three gates, each an open rough arch with a sign: "lint", "test", "dbt build", each with a tick in a circle. At the far right a cylinder labelled "production" with a small table on it.
- **Accent:** violet behind the card "my change". No blue.
- **Bubbles:** none.

#### `0-02-cast.js`

- **Reader gets:** who is in the story, and what the four chapters teach.
- **Caption:** "the same homestay booking app in hanoi. one repo, and nothing checks it."
- **People:** an, tuan, linh, hoa, bao in one row, `s` about 0.55, x at 170, 460, 750, 1040, 1330. Under each: name, role in grey, and one grey line (38px): an / analyst / "changes tables"; tuan / engineer / "reviews changes"; linh / founder / "reads the numbers"; hoa / marketing lead / "counts paid only"; bao / sales lead / "counts pending too".
- **Draw:** below the row, a contents box with four lines: "1  catch it on your laptop", "2  let a clean machine check it", "3  check the data too", "4  ship it safely".
- **Accent:** violet behind the contents line of chapter 1. No blue.
- **Bubbles:**
  - an: "i change a file, and hope."
  - tuan: "hope is not a check."

### Chapter 1: catch it on your laptop (stages 0 to 2)

#### `1-01-opener.js`

- **Reader gets:** chapter 1 is about finding mistakes on your own computer, before anyone else sees them.
- **Caption:** `cChapter('chapter 1', 'catch it on your laptop', 'one small rename on a friday')`.
- **People:** none.
- **Draw:** a wall calendar strip with four boxes: "fri", "sat", "sun", "mon". In "fri" a small paper `status` with an arrow to `booking_status`. In "mon" a cracked table. A dotted line runs from fri to mon.
- **Accent:** no extra violet. The dotted line may be blue.
- **Bubbles:** none.

#### `1-02-friday-rename.js`

- **Reader gets:** a mistake that nobody checks on Friday breaks the build on Monday, and people read old numbers.
- **Caption:** "on friday an renames a column. on monday morning the tables are rebuilt."
- **People:** linh (left, neutral, next to a paper table), an (right, `think`, unsure).
- **Draw:** at the top left an editor `stg_bookings.sql` with `status` struck through and `status as booking_status` below. An arrow to a terminal (centre) with the output of block B: the `[ERROR]` line, the two `Binder Error` lines, `...` and the `Done.` line. Next to linh a paper headed `city_revenue` with a hand note "last week's numbers".
- **Accent:** violet behind the words `a column named "status"`. No blue.
- **Bubbles:**
  - linh: "the revenue looks fine. nothing changed at all."
  - an (`think:true`): "that is the problem."

#### `1-03-ci-and-cd.js`

- **Reader gets:** CI checks every change before it joins main, and CD gets a checked change safely to the people who use it.
- **Caption:** "two short names, two questions."
- **People:** tuan (left, happy), an (right, `think`, neutral).
- **Draw:** one line from left to right: "an's change", a gate, `main`, a van, "readers". A bracket over the first half: "CI, continuous integration: is this change good?". A bracket over the second half: "CD, continuous delivery or deployment: how does it reach users safely?". Under the CI bracket three grey words: "every change", "the same checks", "a clean machine".
- **Accent:** violet behind "is this change good?". No blue.
- **Bubbles:**
  - tuan: "your rename was fine. nobody asked the other model."
  - an: "so let a machine ask. every time."

#### `1-04-exit-codes.js`

- **Reader gets:** every check ends with a number: 0 means passed, any other number means failed, and that number is all CI looks at.
- **Caption:** "every command ends with a number. 0 means passed. anything else means failed."
- **People:** an (left, `point` at the table).
- **Draw:** a terminal with three lines: `$ pytest -q`, `$ echo $?`, `0` (leave a gap after the first line with a grey note "(output)"). Below it the table of block C, four rows, with a tick or a cross in a circle at the end of each row. A small note by the table: "a copy of the repo with two mistakes in it".
- **Accent:** violet behind the exit code column. No blue.
- **Bubbles:**
  - an: "ruff and dbt say no. the change waits."

#### `1-05-ruff.js`

- **Reader gets:** a linter reads your code without running it, and each message says where the problem is and which rule found it.
- **Caption:** "ruff is a linter for python. it reads the code and does not run it."
- **People:** an (left, neutral), tuan (right, neutral).
- **Draw:** an editor `stays/extra.py` with the code of block D. Under it a terminal with the `ruff check --output-format concise` command and its first message, large. Labels with lines to its parts: `stays/extra.py` "file", `1:8` "line, column", `F401` "the rule", `[*]` "ruff can fix this one". Then the B006 message on two lines.
- **Accent:** violet behind `F401`. A blue circle round `tags=[]` in the editor.
- **Bubbles:**
  - an: "ruff check --fix removed the import. it left the list alone."
  - tuan: "every call shares that one list. that fix is yours."

#### `1-06-format-and-rules.js`

- **Reader gets:** the formatter settles the layout, and the rules live in a file in the repo, so everybody gets the same answer.
- **Caption:** "an and tuan stop arguing about spaces. the rules move into the repo."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** top: two small editors, before and after `ruff format` (block D, `stays/messy.py`), with an arrow labelled `ruff format`. A grey note: "`ruff format --check` only reports. that is the one for CI". Bottom: an editor `pyproject.toml` with the two `[tool.ruff]` tables. Three thin lines go from it to three small boxes: "an's laptop", "tuan's laptop", "CI".
- **Accent:** violet behind the line `select = ["E", "F", "I", "B", "UP"]`. No blue.
- **Bubbles:**
  - tuan: "i liked my spaces."
  - an: "nobody has to like it. it is the same for everyone."

#### `1-07-sqlfluff.js`

- **Reader gets:** sqlfluff does the same for SQL: it needs the dialect, it fills in the dbt names first, and it never checks the numbers.
- **Caption:** "sqlfluff is a linter for SQL. it has to know which database you write for."
- **People:** an (bottom right, happy).
- **Draw:** left, an editor `extra.sql` with the one-line query of block E. A machine box "sqlfluff" in the middle; into it from above goes a paper `.sqlfluff` with the four lines of block E. Right, the clean query after `sqlfluff fix`. Between query and machine a small grey note: "`{{ ref(...) }}` is filled in first". Under the machine the `CP01` message.
- **Accent:** violet behind `dialect = duckdb`. No blue.
- **Bubbles:**
  - an: "tidy SQL can still give a wrong number. that check comes later."

#### `1-08-hook-gate.js`

- **Reader gets:** a pre-commit hook runs your checks after you type git commit, and a failing check means there is no commit.
- **Caption:** "a hook is a script that git runs for you. this one runs before every commit."
- **People:** an (left, unsure, looking at the gate).
- **Draw:** top, an editor `.pre-commit-config.yaml` with the first config of block F. Middle, a road with a closed gate "pre-commit": left of it a paper `stays/wave.py`, right of it an empty commit circle. Below, a terminal: `$ git commit -m "Add wave"` and the four output lines. Grey note at the editor: "once per clone: `pre-commit install`".
- **Accent:** violet behind `ruff check ... Failed`. No blue.
- **Bubbles:**
  - an: "no commit. good. i fix it, add it, and try again."

#### `1-09-pinned-hooks.js`

- **Reader gets:** you can use hooks that other projects publish, and you pin each one to an exact version so everybody runs the same check.
- **Caption:** "other people publish hooks too. an borrows two, and writes down the exact version."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** an editor `.pre-commit-config.yaml` with the second config of block F. From each `rev:` line an arrow to a small flag: `v6.0.0` and `4.6.1`. Below, a terminal: `$ git commit -m "Add export"` and the four output lines about `seeds_big.csv`.
- **Accent:** violet behind `rev: v6.0.0`. A blue arrow from that line to its flag.
- **Bubbles:**
  - tuan: "a tag stays. a branch moves under your feet."
  - an: "and git keeps a big file forever. glad it stopped me."

#### `1-10-no-verify.js`

- **Reader gets:** anybody can skip a hook, so hooks are fast help for you, and the same checks must also run somewhere nobody can skip them.
- **Caption:** "then an finds the back door."
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** the gate of page 1-08, closed, with a small open side door next to it. A big paper `seeds_big.csv (701 KB)` goes through the side door. Above it a terminal with one line: `$ git commit --no-verify -m "Add export"`. At the bottom two boxes: "hooks: fast help, on your laptop" and, dashed, "the same checks, on a shared machine".
- **Accent:** violet behind `--no-verify`. No blue.
- **Bubbles:**
  - an: "one flag, and no hook runs at all?"
  - tuan: "and a new clone has none until somebody installs them."

#### `1-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 1 in one place.
- **Caption:** "what an learned", 80px, with "chapter 1" in grey above it.
- **People:** an (bottom left, happy).
- **Draw:** five lines at about 48px, each with a short hand dash: "CI asks: is this change good?"; "exit code 0 passes, anything else fails"; "ruff reads python, sqlfluff reads SQL"; "the rules live in the repo"; "a hook stops me, but i can skip it".
- **Accent:** violet behind the second line. No blue.
- **Bubbles:**
  - an (`think:true`): "i need a machine that cannot be talked out of it."

### Chapter 2: let a clean machine check it (stages 3 and 4)

#### `2-01-opener.js`

- **Reader gets:** chapter 2 is about tests that can fail, and a workflow that runs them on a fresh machine for every change.
- **Caption:** `cChapter('chapter 2', 'let a clean machine check it', 'tests that can fail, and a robot that runs them')`.
- **People:** none.
- **Draw:** a laptop on the left with stickers, papers and crumbs around it. On the right a plain, empty computer box with a small sign "new". A blue arrow from the laptop to the box, labelled "my change".
- **Accent:** no extra violet. The arrow is the blue mark.
- **Bubbles:** none.

#### `2-02-weak-and-sharp.js`

- **Reader gets:** a test is only worth something if it fails when the code is wrong, so compare with the exact answer.
- **Caption:** "booking 44 is 5 nights. an writes two tests, then breaks the code on purpose."
- **People:** an (left, `think`, neutral), tuan (right, happy).
- **Draw:** top, a small paper: "booking 44: 12 jan to 17 jan 2020 = 5 nights". Middle, an editor `tests/test_nights.py` with `test_weak` and `test_sharp` (block G). A small card pinned next to it: the planted bug, `(check_out - check_in).days + 1`. Below, a terminal with the pytest command and its output. A tick at `test_weak` with the note "6 is more than 0", a cross at `test_sharp`.
- **Accent:** violet behind `assert 6 == 5`. No blue.
- **Bubbles:**
  - an: "the weak one is still green. it would accept 100."
  - tuan: "break it, run it, put it back."

#### `2-03-test-the-edges.js`

- **Reader gets:** bugs sit at the edges, so give one test a table of odd inputs, and test that bad input is refused.
- **Caption:** "real data is full of odd spellings. one test can try them all."
- **People:** an (bottom left, happy).
- **Draw:** left, an editor `tests/test_city.py` with the `parametrize` code of block G. Right, four rows as a table: `"Hanio"`, `" hoi an "`, `"DANANG"`, `"sa pa"`, each with an arrow to `Hanoi`, `Hoi An`, `Da Nang`, `Sa Pa` and a tick. Below, a small editor with `test_same_day_is_refused` and the hand note "in and out on the same day must be an error".
- **Accent:** violet behind the row `"Hanio"` to `Hanoi`. No blue.
- **Bubbles:**
  - an: "one test, four cases. next typo, one more line."

#### `2-04-150-or-220.js`

- **Reader gets:** test a query on a tiny table whose answer you know, and include the row that must not count.
- **Caption:** "hoa counts paid bookings. bao counts pending ones too. a test writes the answer down."
- **People:** hoa (left, happy), an (centre, neutral), bao (right, unsure). `s` about 0.6.
- **Draw:** a small table with columns `amount` and `status`: 100 paid, 50 paid, 70 pending. An arrow into a box with the query: `select sum(amount) as revenue`, `from bookings`, `where status = 'paid'`. Out of it: `150` with a tick. Next to it `220` crossed out. Grey note: "made in memory by duckdb, gone after the test".
- **Accent:** violet behind the row `70 pending`. No blue.
- **Bubbles:**
  - hoa: "150."
  - bao: "220!"
  - an: "without the 70, both queries say 150. keep it in."

#### `2-05-slow-tests.js`

- **Reader gets:** a marker names a group of tests, so the slow ones stay out of the quick run and still run when you ask.
- **Caption:** "one test reads every booking. an does not want to wait for it after each small edit."
- **People:** an (left, happy).
- **Draw:** two trays. Tray "quick": 9 small cards. Tray "slow": 1 big card with `@pytest.mark.slow`. Under them the terminal with the two commands of block G and their last lines. An editor strip `pyproject.toml` with the two lines `markers` and `addopts`. Grey note: "`--strict-markers`: a typo in a marker name is an error. no tests at all: exit code 5".
- **Accent:** violet behind `"not slow"` in `addopts`. No blue.
- **Bubbles:**
  - an: "quick tests all day. the slow one when i ask."

#### `2-06-workflow-parts.js`

- **Reader gets:** a workflow is a file in the repo that tells GitHub when to run, on which machine, and which steps to do.
- **Caption:** "a workflow is a file that tells github what to run, and when."
- **People:** an (bottom left, happy), tuan (bottom right, neutral), `s` 0.55.
- **Draw:** one big editor `.github/workflows/ci.yml` with the whole file of block H. Brackets with hand labels at the right: `on:` "event: when"; `check:` "job: a group of steps"; `runs-on:` "runner: a fresh linux machine"; the list under `steps:` "steps: from top to bottom"; `uses:` "somebody's published action"; `run:` "a command, as in your terminal".
- **Accent:** violet behind the three lines from `on:` to `push:`, in one swipe. No blue.
- **Bubbles:**
  - tuan: "nobody can type --no-verify over there."
  - an: "the same commands i already type. just written down."

#### `2-07-empty-machine.js`

- **Reader gets:** the runner starts empty, so every job first copies the repo, then installs the tools, and only then checks.
- **Caption:** "the machine starts empty. no repo, no python packages, nothing of yours."
- **People:** an (left, `think`, neutral).
- **Draw:** four boxes from left to right, the same computer filling up: 1 empty; 2 with a folder `stays/` and the label `actions/checkout@v7`; 3 with a toolbox and the labels `astral-sh/setup-uv@v10.4.2` and `uv sync --locked`; 4 with a tick and the label `uv run pytest`. If four in a row are too narrow, use two rows of two. Under box 3 a grey note: "`--locked`: exactly the versions in `uv.lock`, or fail".
- **Accent:** violet behind `actions/checkout@v7`. A blue arrow between boxes 1 and 2.
- **Bubbles:**
  - an: "a file that is only on my laptop cannot help me there."

#### `2-08-triggers.js`

- **Reader gets:** the lines under on decide which events start the workflow, and a workflow that never starts leaves its check waiting.
- **Caption:** "when should it run? an picks the events."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** three doors, two of them into one box `CI`. Door 1: `pull_request`, sign "a pull request is opened, or gets new commits". Door 2: `push` with `branches: [main]`, sign "a push to main". Door 3, dashed, leads to its own dashed box "another workflow": `schedule` with `cron: "30 1 * * 1"`, sign "monday 01:30 UTC, 08:30 in hanoi". In front of door 2 a small paper "push to `fix-typo`" that is turned away. At the bottom a grey strip: "`paths:` can skip a workflow. then a required check waits as Pending, and the merge is blocked".
- **Accent:** violet behind `pull_request`. No blue.
- **Bubbles:**
  - an: "why check main again, after the merge?"
  - tuan: "main is what ships. i want to know it is green."

#### `2-09-actionlint.js`

- **Reader gets:** a workflow file can have mistakes too, and actionlint finds them before you push.
- **Caption:** "who checks the file that runs the checks?"
- **People:** an (bottom left, unsure).
- **Draw:** an editor with lines 7 to 9 of the file: `jobs:`, `check:`, `runs_on: ubuntu-latest`, with the line numbers 7, 8, 9 in grey. Under it a terminal: `$ actionlint` and the three lines of block H. Labels: `9:5` "line 9, column 5". Below, a second small terminal: `$ actionlint` and nothing under it, with the note "fixed: it prints nothing". A tick next to it.
- **Accent:** violet behind `runs_on` in the editor. No blue.
- **Bubbles:**
  - an: "one underscore. i found it here, not after three pushes."

#### `2-10-checks-that-cannot-fail.js`

- **Reader gets:** some small settings turn a failing check green, so a check only counts if you have seen it turn red.
- **Caption:** "the test is broken. two of these four steps say everything is fine."
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** a table with the four rows of block I. Column 1, the step: `uv run pytest`; `uv run pytest || true`; `uv run pytest | tee test-report.txt`; the same pipe with `shell: bash` under it. Column 2, the exit code: 1, 0, 0, 1. Column 3: cross, tick, tick, cross. A hand note at the two ticks: "a lie". A grey note at row 4: "`shell: bash` switches on pipefail".
- **Accent:** violet behind `|| true`. A blue circle round the 0 in row 3.
- **Bubbles:**
  - an: "that check was green for weeks. it could not be red."
  - tuan: "break something, and watch it turn red. then trust it."

#### `2-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 2 in one place.
- **Caption:** same layout as 1-11, with "chapter 2".
- **People:** an (left, happy).
- **Draw:** five lines: "a good test fails when the code is wrong"; "test the edges, and the row that must not count"; "a workflow: event, job, steps, runner"; "the machine is empty: copy, install, check"; "never trust a check i have not seen red".
- **Accent:** violet behind the last line. No blue.
- **Bubbles:**
  - an (`think:true`): "the code is checked. nobody has looked at the data yet."

### Chapter 3: check the data too (stages 5 to 7)

#### `3-01-opener.js`

- **Reader gets:** chapter 3 splits the work into several jobs, and adds the check that builds the tables.
- **Caption:** `cChapter('chapter 3', 'check the data too', 'more jobs, a rehearsal, and a small warehouse for every pull request')`.
- **People:** none.
- **Draw:** three small computers in a row: "lint", "test", "warehouse". The third has a cylinder standing on it. An arrow from the first two to the third.
- **Accent:** no extra violet. The arrow to "warehouse" may be blue.
- **Bubbles:** none.

#### `3-02-many-jobs.js`

- **Reader gets:** separate jobs run at the same time and each gives its own answer, and needs makes one job wait for the others.
- **Caption:** "one long job stops at the first mistake. three jobs each give an answer."
- **People:** an (left, happy).
- **Draw:** left, an editor with the first block J code. Right, three lanes: `lint` and `test` start together, `warehouse` starts after both. Results at the end of the lanes: `lint` a cross and "failure", `test` a tick and "success", `warehouse` a dashed box and "skipped". Under `lint` the line ``F401 [*] `os` imported but unused``. Grey note: "each job gets its own empty machine, so each one installs again".
- **Accent:** violet behind `needs: [lint, test]`. No blue.
- **Bubbles:**
  - an: "lint is red, and i still see that the tests pass."

#### `3-03-matrix.js`

- **Reader gets:** a matrix runs the same job once for each value in a list, here for two versions of Python.
- **Caption:** "tuan has python 3.12. an has 3.13. so test both."
- **People:** tuan (left, neutral), an (right, neutral).
- **Draw:** left, an editor with the matrix of block J. Right, the job card `test` that splits into two cards: `test (3.12)` with a tick and `test (3.13)` with a tick. Hand notes: at `fail-fast: false` "let both finish"; at the versions "keep the quotes: 3.10 without them becomes 3.1".
- **Accent:** violet behind `["3.12", "3.13"]`. No blue.
- **Bubbles:**
  - tuan: "it works on my machine."
  - an: "now it has to work on both."

#### `3-04-cache-or-artifact.js`

- **Reader gets:** a cache only saves time and may be gone, and an artifact is how one job hands a file to the next.
- **Caption:** "jobs do not share files. there are two shelves, for two different needs."
- **People:** an (bottom left, happy).
- **Draw:** two shelves. Shelf 1 "cache": a box labelled `pre-commit-Linux-9b24041d...`, notes "things i could download again", "a changed config file gives a new key", "may be empty tomorrow". Shelf 2 "artifact": a cylinder `stays.duckdb`, notes "things this run made", "kept 90 days by default". Under shelf 2, the job `build` with an arrow in, `actions/upload-artifact@v7`, and the job `report` with an arrow out, `actions/download-artifact@v8`. Grey note: "`report` needs `build`, or it starts too early".
- **Accent:** violet behind "artifact". The arrow out of the shelf is blue.
- **Bubbles:**
  - an: "a cache is a favour. an artifact is a delivery."

#### `3-05-secret-for-one-step.js`

- **Reader gets:** a secret is stored on GitHub, the file holds only its name, and only the step that needs it should get it.
- **Caption:** "one step calls the booking API. it needs a token. the others do not."
- **People:** an (left, neutral), tuan (right, neutral).
- **Draw:** centre, an editor with the secret step of block K. Right, a locked box "repo secrets" with a label `BOOKING_API_TOKEN` and one wire to this step only. Around it two more step cards, `uv sync --locked` and `uv run pytest`, without a wire. Grey notes: "logs show `***`"; "a pull request from a fork gets no secrets, so this step runs on push only".
- **Accent:** violet behind `${{ secrets.BOOKING_API_TOKEN }}`. The wire is blue.
- **Bubbles:**
  - an: "can i just put it at the top of the file?"
  - tuan: "then every step can read it. give it to one."

#### `3-06-act.js`

- **Reader gets:** act runs your workflow on your own computer in Docker, so you can see red without pushing.
- **Caption:** "an wants a real run without ten commits called fix ci. act does it on the laptop."
- **People:** an (bottom left, happy), tuan (bottom right, neutral), `s` 0.55.
- **Draw:** a terminal with the output of block L. Next to it a laptop with three small container boxes, "lint", "test-1" and "test-2", and an unplugged cable to a cloud labelled "github". Hand note at the FAILED lines: "start here, at the first failure".
- **Accent:** violet behind `test_parse_price_reads_decimal_comma`. No blue.
- **Bubbles:**
  - an: "it cannot read 12,5 any more. i fix it. nothing was pushed."
  - tuan: "a good sign. the run on github still decides."

#### `3-07-dbt-build-in-ci.js`

- **Reader gets:** dbt build in CI builds the tables and tests the data, and a bad row stops everything that comes after it.
- **Caption:** "the code is clean and the tests pass. but listing 7 is now in a city called Sapa Town."
- **People:** an (bottom left, unsure).
- **Draw:** a chain of three boxes: `stg_listings`, `fct_bookings`, `city_revenue`. A cross in a circle on `stg_listings`; the other two are dashed with "skipped". Above the first box the data test of block M (the last four lines, from `data_tests:`). Below, a terminal with `$ dbt build --target ci` and the output of block M.
- **Accent:** violet behind `FAIL 1`. No blue.
- **Bubbles:**
  - an: "ruff cannot see this. pytest cannot see this. dbt build can."

#### `3-08-test-before-the-join.js`

- **Reader gets:** a join can drop a bad row before the test sees it, so test where the problem is still visible.
- **Caption:** "booking 44 points to listing 99. there is no listing 99. and every check is green."
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** left, a small table `stg_bookings` with columns `booking_id`, `listing_id` and the row 44, 99. Middle, a funnel "inner join `stg_listings`". Right, a table `fct_bookings` with the same two columns and "0 rows for booking 44". A paper scrap with "44, 99" falls out below the funnel. Bottom, an editor `staging.yml` with the `relationships` test of block M and an arrow to `stg_bookings`.
- **Accent:** violet behind the row 44, 99 in `stg_bookings`. The arrow from the test to `stg_bookings` is blue.
- **Bubbles:**
  - an: "a whole booking is gone, and nobody complained."
  - tuan: "test it here, before the join."

#### `3-09-a-schema-per-pull-request.js`

- **Reader gets:** CI builds in its own schema, one per pull request, so it never writes over your work or over production.
- **Caption:** "bao wants to see paid nights per city. an opens pull request 12. where does CI build it?"
- **People:** bao (left, happy), an (centre, happy), tuan (right, neutral). `s` about 0.55.
- **Draw:** three groups side by side, each made of small cylinders: `dev` with the note "you, on your laptop"; `pr_12` and `pr_13` with the note "CI, one per pull request"; `prod` with the note "the readers". A fence around `prod`. Below, the target `ci` of block M, and the terminal line `$ DBT_SCHEMA=pr_12 dbt build --target ci` with `OK created sql table model pr_12.city_revenue ... [OK 4]`.
- **Accent:** violet behind `pr_12` in the terminal line. No blue.
- **Bubbles:**
  - bao: "bookings i can count. how many nights were paid?"
  - an: "one new column. let me open a pull request."
  - tuan: "mine is 13. we will not bump into each other."

#### `3-10-build-only-what-changed.js`

- **Reader gets:** with a saved copy of production's manifest, dbt builds only the changed model and reads the rest from production.
- **Caption:** "imagine 300 models, and one of them changed. CI does not have to build them all."
- **People:** an (bottom left, happy), `s` 0.55.
- **Draw:** two rows. Top row "prod": the solid chain `stg_bookings`, `fct_bookings`, `city_revenue`. Bottom row "pr_12": only `city_revenue` solid, with the line `sum(nights) as paid_nights,` pinned to it; the others are missing. An arrow from `prod.fct_bookings` down to `pr_12.city_revenue`. Below, a terminal with the command and output of block M (page 3-10). Hand notes: at `state:modified+` "what changed, and all after it"; at `--defer` "read the rest from prod"; at `../prod-state` "saved from the last production build". Grey line at the bottom: "new bad rows change no file. so run the full build on a schedule too."
- **Accent:** violet behind `state:modified+`. The arrow from prod down to `pr_12` is blue.
- **Bubbles:**
  - an: "3 of 22. and pull request 12 is green."

#### `3-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 3 in one place.
- **Caption:** same layout as 1-11, with "chapter 3".
- **People:** an (left, happy).
- **Draw:** five lines: "split jobs, and use needs for the order"; "a cache saves time, an artifact carries a file"; "a secret goes to one step"; "dbt build checks the data, not only the code"; "test before the join, build only what changed".
- **Accent:** violet behind the fourth line. No blue.
- **Bubbles:**
  - an (`think:true`): "it is green. so who stops me when it is red?"

### Chapter 4: ship it safely (stages 8 and 9)

#### `4-01-opener.js`

- **Reader gets:** chapter 4 is about rules for main, version numbers, and a deploy that can fail without hurting readers.
- **Caption:** `cChapter('chapter 4', 'ship it safely', 'from a green pull request to the numbers people read')`.
- **People:** none.
- **Draw:** a small castle gate named `main` on the left, a road, and on the right a signpost named `current` that points to a box `1.3.0`. A second box, `1.4.0`, is still dashed.
- **Accent:** no extra violet. A blue arrow from the gate along the road.
- **Bubbles:** none.

#### `4-02-red-is-only-advice.js`

- **Reader gets:** a red check does not block a merge by itself, and a ruleset on main turns the advice into a gate.
- **Caption:** "a red check is only advice. the merge button still works, until main has rules."
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** left, a pull request card "a change" with a cross and a button "Merge" that is still open. An arrow to the right half: `main` as a gate with a sign "ruleset, active" and the six short lines of block O. Grey note at the bottom: "free for public repos. a private repo needs a paid plan".
- **Accent:** violet behind "check `ci-ok` must be green". No blue.
- **Bubbles:**
  - an: "so anybody could merge my friday rename."
  - tuan: "not now. you need a green ci-ok, and me."

#### `4-03-one-gate-job.js`

- **Reader gets:** require one gate job that needs all the others and always runs, because a skipped job counts as success.
- **Caption:** "main asks for one check, not a list. that check asks all the others."
- **People:** an (bottom left, `think`, neutral), tuan (bottom right, neutral), `s` 0.55.
- **Draw:** top, three job boxes `lint` (cross), `test` (tick), `warehouse` (dashed, "skipped") with lines into one box `ci-ok` (cross). Middle, an editor with the `ci-ok` job of block O. Bottom, two small cases: "without `always()`: lint fails, `ci-ok` is skipped, and skipped counts as success"; "with `always()`: `ci-ok` runs, and turns red".
- **Accent:** violet behind `if: always()`. No blue.
- **Bubbles:**
  - an: "skipped counts as success? then my gate would open."
  - tuan: "exactly when it should stay shut."

#### `4-04-version-numbers.js`

- **Reader gets:** a version number tells readers what a change means for them: major breaks something, minor adds something, patch fixes something.
- **Caption:** "main is version 1.3.0 today. what will pull request 12 make it?"
- **People:** an (left, happy), linh (right, neutral).
- **Draw:** the number `1.3.0` very large, with a line from each part to a card: "major: you must change something. a column is renamed. `2.0.0`", "minor: something new, old things still work. `1.4.0`", "patch: a fix, nothing new. `1.3.1`". Below, a terminal with `$ uv version 1.4.0` and its output, and a paper `CHANGELOG.md` with the `## 1.4.0` part of block P.
- **Accent:** violet behind the card "minor". No blue.
- **Bubbles:**
  - linh: "do i have to change my report?"
  - an: "no. one new column, nothing else moves. so 1.4.0."

#### `4-05-tag-a-release.js`

- **Reader gets:** a tag marks one commit for good, and pushing it can start a workflow that publishes the release.
- **Caption:** "a branch moves. a tag stays. an tags the version that readers have today."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a line of commits on `main`. The last one carries a flag `v1.3.0`; the label `main` is next to it, with a small dotted arrow to the right "moves on". Below, a terminal with the three commands and the one output line of block P. From the flag an arrow to a card `release.yml` with `tags: ["v*"]`, and on to a card "release page". On `release.yml` a hand note: "tag and version differ? stop."
- **Accent:** violet behind `v1.3.0` on the flag. The arrow from the flag to `release.yml` is blue.
- **Bubbles:**
  - an: "git push did not send my tag."
  - tuan: "push it by name. and never move it after that."

#### `4-06-build-aside.js`

- **Reader gets:** build the new version next to the live one, and go live by moving one link.
- **Caption:** "deploy means: put the new version where people read it. never build on top of the live one."
- **People:** an (left, `point` at the link), linh (right, happy, reading).
- **Draw:** the folder `site/` of block Q as a picture: `releases/1.3.0` with a cylinder and a tick, `releases/.new` with a dashed cylinder and the note "built and tested here first". A signpost `current` points to `1.3.0`. linh reads through the signpost: a line from linh to `site/current/stays.duckdb`. A dashed arrow shows where `current` will point next: `releases/1.4.0` (dashed box).
- **Accent:** violet behind `current`. The dashed arrow is blue.
- **Bubbles:**
  - an: "you always open current. i only move the sign."
  - linh: "i did not even notice. i like that."

#### `4-07-smoke-test.js`

- **Reader gets:** a smoke test asks the finished file one blunt question, is there anything here, and it can catch what green tests miss.
- **Caption:** "an rehearses on the laptop, and plants a mistake: every paid booking becomes pending."
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** two terminals, one above the other. The first, title `dbt build`: `Done. PASS=22 WARN=0 ERROR=0 ... TOTAL=22`, with a tick. The second, title `smoke test`: the command and the two-line failing output of block Q, with a cross. Between them a grey note: "`pending` is an allowed status, so no data test complains".
- **Accent:** violet behind `0 cities, revenue 0.00`. No blue.
- **Bubbles:**
  - an: "22 green ticks, and an empty table."
  - tuan: "that is why you ask the finished file."

#### `4-08-stop-at-the-first-failure.js`

- **Reader gets:** a script runs on after a failed line unless you tell it to stop, so a deploy script starts with set -euo pipefail.
- **Caption:** "a shell script does not stop when a line fails. a deploy script has to."
- **People:** an (bottom left, happy), `s` 0.55.
- **Draw:** top, an editor `scripts/deploy.sh` with these lines of block Q: `set -euo pipefail`, `...`, the `dbt build` line, `...`, the smoke test line, `...`, the `mv` line, the `ln -sfn` line, the `echo` line. Bottom, two columns with the same bad data. Left, "without the first line": last line `deployed 1.4.0`, exit code 0, signpost `current` to `1.4.0` with an empty cylinder, and a tick with the note "a lie". Right, "with it": last line `smoke test failed: city_revenue is empty`, exit code 1, signpost `current` still to `1.3.0`, full cylinder.
- **Accent:** violet behind `set -euo pipefail`. No blue.
- **Bubbles:**
  - an: "it failed, and readers still have yesterday's good file."

#### `4-09-ci-deploys.js`

- **Reader gets:** a workflow does the deploy after the checks, only from main, and one at a time.
- **Caption:** "tuan approves, an merges pull request 12, and a workflow does the deploy."
- **People:** an (left, happy), tuan (right, happy), `s` 0.55.
- **Draw:** top, an editor `deploy.yml` with the deploy job of block Q. Hand notes: at `needs: check` "after the checks"; at `if:` "only main"; at `concurrency:` "one at a time"; at `cancel-in-progress: false` "let a running deploy finish". Bottom, a timeline headed "two merges, one minute apart": 10:00 "deploy A starts"; 10:01 "deploy B waits"; 10:03 "A ends, B starts"; 10:06 "B ends".
- **Accent:** violet behind `needs: check`. No blue.
- **Bubbles:**
  - an: "not from my laptop?"
  - tuan: "your laptop has your files. main has the checked ones."

#### `4-10-live.js`

- **Reader gets:** the new version is live, and going back is the same small move: point the link at the old release.
- **Caption:** "1.4.0 is live. and the way back is one line."
- **People:** bao (left, happy), linh (centre, happy), an (right, happy). `s` about 0.55.
- **Draw:** top, a paper `city_revenue` with the four rows and four columns of block N. Middle, the signpost `current` now points to `1.4.0`; `1.3.0` still stands next to it. Bottom, a terminal with the `ln -sfn` line of block Q and the hand note "only if something is wrong. nothing is built again".
- **Accent:** violet behind the column `paid_nights`. A dashed blue arrow from `current` back to `1.3.0`.
- **Bubbles:**
  - bao: "281 paid nights in hanoi!"
  - linh: "and the revenue did not move. good."
  - an: "if it was wrong, i could be back in a second."

#### `4-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 4 in one place.
- **Caption:** same layout as 1-11, with "chapter 4".
- **People:** an (left, happy).
- **Draw:** five lines: "a red check needs a rule to stop a merge"; "one gate job, and it always runs"; "the version tells readers what changed"; "build aside, smoke test, then move the link"; "main deploys, my laptop does not".
- **Accent:** violet behind the fourth line. No blue.
- **Bubbles:**
  - an (`think:true`): "i shipped on a friday. i am not even scared."

### Epilogue

#### `5-01-another-friday.js`

- **Reader gets:** all the parts form one pipeline, and the mistake from the first page now stops before the merge.
- **Caption:** "epilogue: another friday. the same rename. this time it does not get far."
- **People:** an (bottom left, happy), tuan (bottom right, happy), `s` 0.55.
- **Draw:** the whole path as six boxes in two rows of three, joined by arrows: `git commit` "hooks run"; `pull request` "lint, test, warehouse"; `ci-ok` "one gate"; `merge` "into main"; `deploy` "build, smoke test, switch"; `live` "readers". The paper `status as booking_status` stops at `ci-ok`, which has a big cross; the last three boxes stay quiet and grey, and `live` still says `1.4.0`. Under the path a small checks list: `lint` tick, `test (3.12)` tick, `test (3.13)` tick, `warehouse` cross, `ci-ok` cross. Next to it one line: `column named "status"` with the note "dbt build found it". Grey line at the bottom: "a version tag starts the release page".
- **Accent:** violet behind `ci-ok` in the path. No blue.
- **Bubbles:**
  - an: "red, on friday, on my branch. nobody else saw it."
  - tuan: "and linh sleeps through it."

#### `5-02-the-end.js`

- **Reader gets:** the story is over, and the free course is where you build these checks yourself.
- **Caption:** "the end" by hand at about 130px, then "reading about a check is not enough. go and break one." at 56px.
- **People:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, all happy, an `wave`. Names under the feet.
- **Draw:** a terminal window with three lines: `$ cd ~/learn_cicd`, `$ source .venv/bin/activate`, `$ cicd-learn`. Under it, 50px: "the free course: CI/CD", then `https://marklearndata.com/courses/#cicd` on its own line, then in grey "10 stages, on mac and windows (WSL). every check runs on your computer".
- **Accent:** violet behind the address. No blue.
- **Bubbles:** none.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble or a window, bubbles overlapping faces or each
other, a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent data.
Compare every command, file and output with this brief, character by character: quotes, dashes, `_` or
`-` in `runs-on`, `@v` numbers, `${{ }}`, indentation. Check that every tick and cross matches the exit
code next to it. Count the violet swipes (one at most) and blue marks (one at most).
Re-render until clean (usually two passes).

## Build the PDF

From the top of the repo:

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/pdf.mjs comics/cicd/images pdfs/cicd-comic.pdf
```

It binds every PNG in `comics/cicd/images/` in file-name order. Only the agent that assembles the comic runs
this, once all 48 pages are clean. The same agent makes the `<img>` list in `comics/cicd/index.html`.
