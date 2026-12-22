# Comic brief: "learn airflow, drawn"

A 48-page comic that teaches Apache Airflow 3 to beginners. It is one comic in a series. The pilot is
`comics/analytics-stack/` and this one keeps its format, its cast and its company.
Portrait pages, one panel per page, a big narration line at the top, stick people talking in speech
bubbles, lots of white space, one beat per page. The style is ink on white, rough.js, Architects
Daughter handwriting, a violet highlighter and one blue accent.

This document is everything an artist needs: you do not have to know Airflow. Copy commands, code,
names, dates and numbers from here exactly as written. All words are original.

## Files

- Page scripts: `comics/airflow/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/airflow/src/2-03-operators.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
- Each script writes `comics/airflow/images/<same name>.png`. The PDF binds the PNGs in file-name order.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/airflow/images/2-03-operators.png
// kit: tools/comic-kit.js
// Reader gets: <the "Reader gets" sentence from the page list>
```

- Render only your own files, with Node 22 (the default `node` is 18, which Playwright refuses):

```sh
# from the repo root
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/airflow/src/2-*.js
```

  Never run `tools/render.mjs` with no arguments: that re-renders every deck slide.

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is `comics/analytics-stack/images/0-02-cast.png`).

## Helpers

From `tools/render.mjs` (see `tools/README.md`): `rect ell line curve arrow highlight text
signature person lines cyl frame`, colours `INK GREY BLUE VIOLET`, canvas size `W H`.

From `tools/comic-kit.js` (read it, it is short):

| Helper | Use |
| --- | --- |
| `cCaption(s, y, {size, maxW})` | Narration at the top of the page. Wraps by itself. Returns the y below it. |
| `cBubble(s, cx, cy, {to, size, maxW, think})` | Speech bubble with a tail to `to`. `think:true` for a thought. |
| `cLabel(s, x, y, {side})` | A short dash and a name next to a person: `cLabel('an', x, y)`. |
| `cChapter(label, title, sub)` | The top of a chapter opener page. Returns the y below it. |
| `cWrap(s, maxW, size)` | The wrapping the others use, for your own multi-line text. |

Do not redeclare any helper or kit name in a page (it throws "already declared"). Do not edit
`render.mjs`, `comic-kit.js`, this brief, another comic, or another chapter's files. If you need a small helper, declare
it inside your page with a name nobody else uses. Browser globals clash too: never declare `top`, `window`, `document` or `location`.

## Page rules

1. 1500x2000. One beat per page. Most pages: a caption at the top (1 to 3 lines, size 60 to 70),
   a scene with one to three people, and one to three speech bubbles.
2. People only via `person()`. Typical scale `s` 0.6 to 0.85, ground line `gy` about 1550 to 1800.
   The figure's hair top is at `gy-790*s`; point bubble tails there.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most about 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case (code, table and column names keep their casing). Smallest
   text 38px. Captions 60 to 70px, bubbles 44 to 52px.
6. Real data on screens and papers: draw the rows, numbers and SQL, as written in the page list. The data must
   be correct and match this brief.
7. One violet `highlight()` per page at most, behind the data that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle).
8. No logos: write a tool name by hand in a rough box. No book text.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is: an opener page (`cChapter`, then a small doodle), 9 story pages, and a last
    page "what an learned" that recaps the chapter's key ideas in 3 to 5 short lines.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble, bubbles overlapping faces or each other,
a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent data.
Re-render until clean (usually two passes).

Also check every command, name, date and number against this brief, character by character.

## Story

A small homestay booking company in Hanoi. Guests book listings, and every booking is a row in the app
database. In the pilot comic, an built a warehouse and a set of transforms that must run every night in
order. This comic starts there: the nightly work is still a few Python scripts started by cron on one
machine, and one morning linh's dashboard is wrong. The company needs an orchestrator, so an learns
Airflow. The present day in the story is April 2026.

The cast. All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | In this comic |
| --- | --- | --- |
| an | analyst | The main character, on almost every page. Learns each idea. Never use "he" or "she" for an. |
| tuan | engineer | Built the app. Explains the machinery, protects the app db and the servers. |
| linh | founder | Reads the dashboard at breakfast. Asks plain questions. Not technical. |
| hoa | marketing lead | Uploads `city_sheet.csv`, usually late. Appears on 0-02 and from chapter 3 on. |
| bao | sales lead | Wants reports now and clicks buttons many times. Appears on 0-02 and from chapter 3 on. |

The arc. Each chapter stands alone but picks up where the last one ended.

1. **the first dag.** The cron scripts break. an learns what an orchestrator is, what the parts of
   Airflow do, and builds a first pipeline. It ends with an learning what must not sit at the top of a
   dag file.
2. **real systems, right dates.** an connects the pipeline to the payments API and the warehouse, then
   gives it a clock: cron, data intervals, catchup and backfill.
3. **wait, choose, fail well.** Files arrive late, cities get added, APIs go down. The pipeline learns
   to wait, react, branch, retry and ask for help.
4. **production.** The company grows. One machine is not enough, the app db needs protecting, and
   secrets, tests and logs start to matter. It ends with linh's dashboard ready before breakfast.

## Facts to keep

These are true for Airflow 3 (checked on 3.3, course written for 3.2). Some older tutorials, and some
course pages, say otherwise. Do not "correct" a page back to them.

- Write "airflow 3" on a page, never a minor version, unless the page list shows one.
- The **dag processor** reads the dag files. The **scheduler** decides what is due. The **api server**
  serves the UI and also takes the reports of the workers. Workers do not write to the database directly.
- A new dag starts **paused**. It has to be switched on before its runs execute.
- `catchup` is `False` by default.
- A plain cron string (`"0 6 * * *"`, `"@daily"`) gives a run at a point in time: its interval start and
  end are the same. To get a real one-day window, use `CronDataIntervalTimetable`.
- Cron times are UTC unless a timezone is set. 06:00 UTC is 13:00 in Hanoi. The timezone name for
  Vietnam is `Asia/Ho_Chi_Minh`, also for Hanoi.
- The backfill flags are `--from-date` and `--to-date`. A backfill has its own limit on active runs.
- `retries=2` means 3 tries in total. Backoff waits are at least 5 min, then at least 10 min. Do not
  write exact waits.
- If a pool does not exist, its tasks are not scheduled. They do not fall back to another pool.
- A run is judged by its last tasks. On the trigger-rule page, do not mark the whole run as failed.
- Secrets are looked up in this order: the secrets backend, then environment variables, then the
  metadata db.
- A task that has no free slot is drawn as "waiting". Do not write "queued" for it.
- `mode="reschedule"` gives the slot back between checks and takes it again for each check.
- Colours: draw success as a tick, failed as a cross, skipped as a dashed or grey box. No green or red.
- Code on a page has no import lines unless the page list shows them.

## Sample data

Use the same names and values on every page.

| Thing | Value |
| --- | --- |
| old cron scripts | `extract.py` at 02:00, `transform.py` at 03:00, `load.py` at 04:00 |
| practice dag | `first_dag`, one task `hello`, prints `Hello from Airflow!` |
| main dag | `bookings_daily`, tasks `extract`, `transform`, `load`, about 10,000 new rows a day |
| history dag | `nightly_revenue`, one run per day, midnight to midnight UTC |
| report dag | `revenue_report`, starts when the bookings are updated |
| by-hand dag | `city_report`, started by bao with a form |
| month-end dags | `month_end` starts `commission_report` |
| UI address | `http://localhost:8090` in chapters 1 to 3, `http://localhost:8091` in chapter 4 |
| payments API | connection id `payments_api`, type HTTP, host `pay.example.com`, schema `https` |
| variable | `min_rows` = `100` |
| asset | `s3://homestay/bookings/` |
| late file | `/data/city_sheet.csv`, uploaded by hoa |
| cities | `Hanoi`, `Da Nang`, `Hue`, later also `Da Lat` |
| pool | `app_db_pool`, 2 slots |

Rows of `bookings` for the data interval page (times are UTC):

| id | user_id | listing_id | created_at | belongs to |
| --- | --- | --- | --- | --- |
| 9001 | 8 | 2 | 2026-04-04 05:59 | the run before |
| 9002 | 5 | 2 | 2026-04-04 06:00 | this run |
| 9003 | 12 | 7 | 2026-04-05 05:59 | this run |
| 9004 | 3 | 4 | 2026-04-05 06:00 | the next run |

## Page list

48 pages: 2 front pages, 4 chapters of 11, 2 epilogue pages. The caption is the narration at the top of
the page; you may trim it but not change its meaning. Bubble lines are final. In code, keep the line
breaks and the capital letters. "No people" means no figure is needed.

### Front matter

#### 0-01-cover.js
- **Reader gets:** This is a comic about Airflow: loose scripts on top, one tidy dag that runs them in order at the bottom.
- **Caption:** no caption. Title in the middle: "learn airflow, drawn" (size about 112, two lines), under it "a comic in four chapters" in grey.
- **People:** an, small, bottom right, pointing at the dag.
- **Draw:** Top, the mess: three loose paper scripts at odd angles, `extract.py`, `transform.py`, `load.py`, each with its own little clock (2:00, 3:00, 4:00), and a grey "?" between them. Bottom, the tidy path: three boxes `extract`, `transform`, `load` in a row joined by arrows, one clock in front of the first box, a small chart after the last. Violet behind the word "airflow". One blue arrow, from `extract` to `transform`.
- **Bubbles:** none.

#### 0-02-cast.js
- **Reader gets:** Who the five people are, and what each chapter is about.
- **Caption:** "meet the team at a small homestay booking app in hanoi"
- **People:** linh, tuan, an, hoa, bao in a row, scale about 0.5, an in the middle. Name and role under the feet: linh / founder, tuan / engineer, an / analyst, hoa / marketing, bao / sales.
- **Draw:** Under the people, a contents list of four lines: "1  the first dag", "2  real systems, right dates", "3  wait, choose, fail well", "4  production". Violet behind the first line, "1  the first dag".
- **Bubbles:**
  - linh: "is my dashboard ready?"
  - an: "my scripts run at night. mostly."

### Chapter 1: the first dag

#### 1-01-opener.js
- **Reader gets:** Chapter 1 is about turning loose scripts into one pipeline that Airflow runs.
- **Caption:** `cChapter('chapter 1', 'the first dag', 'from loose scripts to one pipeline')`
- **People:** an, sitting-height scale, looking at the doodle.
- **Draw:** A doodle of three boxes joined by two arrows, with a clock above the first box.
- **Bubbles:** none.

#### 1-02-the-empty-morning.js
- **Reader gets:** Cron starts each script at a fixed time and does not know whether the script before it has finished.
- **Caption:** "three scripts, three alarm clocks. last night the first one was slow."
- **People:** linh (left, unsure), an (right, unsure).
- **Draw:** An editor window titled `crontab` with the three lines below. Under it a timeline from 2:00 to 5:00 with three bars: `extract.py` from 2:00 to 3:20, `transform.py` starting at 3:00, `load.py` starting at 4:00. Violet on the overlap from 3:00 to 3:20, with the label "extract is not done yet".
```text
0 2 * * *  python extract.py
0 3 * * *  python transform.py
0 4 * * *  python load.py
```
- **Bubbles:**
  - linh: "my dashboard shows half a day of bookings."
  - an: "transform started before extract was done."

#### 1-03-orchestrator.js
- **Reader gets:** An orchestrator runs tasks in dependency order, and the picture of tasks and arrows is called a DAG.
- **Caption:** "what an needs is an orchestrator: it knows what must run before what"
- **People:** tuan (left), an (right).
- **Draw:** Three boxes `extract`, `transform`, `load` with arrows. Labels: "task" pointing at a box, "dependency" pointing at an arrow. Under it, large, the three words with their meaning: "directed: arrows have a direction", "acyclic: no loops", "graph: boxes and arrows". Beside it, a small crossed-out sketch of an arrow going from `load` back to `extract`. Violet behind "DAG" where it is written as the title of the drawing. Tool name "airflow" by hand in a rough box.
- **Bubbles:**
  - an: "so transform waits until extract succeeds?"
  - tuan: "yes. and airflow keeps a log of every task."

#### 1-04-the-parts.js
- **Reader gets:** Airflow is a few programs around one database: one reads the files, one decides what is due, workers do the work, one shows the UI.
- **Caption:** "airflow is not one program. it is a small team around one database."
- **People:** tuan, small, pointing at the diagram.
- **Draw:** Middle: cylinder "metadata db". Around it five boxes with a grey job line each: "dag files" (paper stack, "your python"), "dag processor" ("reads the files"), "scheduler" ("decides what is due"), "worker" ("runs the task"), "api server" ("serves the UI"). Arrows: dag files to dag processor, dag processor to metadata db, scheduler to and from metadata db, scheduler to worker, worker to api server ("success or failed"), api server to and from metadata db, a small browser to and from api server. Violet behind "metadata db". Blue: the arrow from scheduler to worker.
- **Bubbles:**
  - tuan: "the database is the memory. the others all depend on it."

#### 1-05-executors.js
- **Reader gets:** The executor decides where tasks run: on the same machine, on a fleet of workers, or in one pod per task.
- **Caption:** "who runs the tasks? that choice is called the executor."
- **People:** an (right).
- **Draw:** Three rows. Row 1 "LocalExecutor": one machine box holding a scheduler and three small task boxes, grey label "one machine. simple. the default." Row 2 "CeleryExecutor": a scheduler, a queue, and three separate worker machines, grey label "add machines to do more". Row 3 "KubernetesExecutor": a scheduler and three separate pods with one task each, grey label "a fresh pod for each task". Violet behind "LocalExecutor".
- **Bubbles:**
  - an: "we have one machine. LocalExecutor it is, for now."

#### 1-06-first-dag.js
- **Reader gets:** A DAG is a Python function with `@dag` on top, and the call on the last line is what registers it.
- **Caption:** "an's first dag is one short python file"
- **People:** tuan (left), an (right).
- **Draw:** An editor window titled `first_dag.py` with the code below. Three short margin notes in grey: "when to run" at `schedule`, "the earliest date" at `start_date`, "skip the missed days" at `catchup`. Violet behind the last line `first_dag()`.
```py
@dag(
    schedule="@daily",
    start_date=datetime(2024, 1, 1),
    catchup=False,
)
def first_dag():
    @task
    def hello():
        print("Hello from Airflow!")

    hello()

first_dag()
```
- **Bubbles:**
  - tuan: "forget the last line and airflow never sees your dag."
  - an: "it's just python. i can do this."

#### 1-07-first-run.js
- **Reader gets:** A new dag starts paused: switch it on, trigger it, and read the task's log in the UI.
- **Caption:** "start airflow, open the UI, and find the dag. it is asleep."
- **People:** an (right, happy).
- **Draw:** Top: a small terminal window with `$ ./start.sh` and grey text "a small script that runs airflow standalone". Below, a browser window titled `http://localhost:8090` with a row "first_dag" and a toggle switch. Three numbered steps: "1 switch it on" (toggle, before and after), "2 trigger" (a button with a play triangle), "3 open the log". Below, a log panel: task `hello`, a tick, `Hello from Airflow!`. Violet behind the log line. Blue circle around the toggle.
- **Bubbles:**
  - an: "new dags start paused. good to know!"

#### 1-08-taskflow.js
- **Reader gets:** Calling one task with another task's result sets the order and passes the value.
- **Caption:** "now the real one. an writes it like three normal functions."
- **People:** tuan (left), an (right).
- **Draw:** An editor window titled `bookings_daily.py` with the code below. Under it the three boxes `extract`, `transform`, `load`, with the value `{"rows": 10000}` written on the first arrow. Violet behind the line `load(transform(extract()))`.
```py
@task
def extract():
    return {"rows": 10000}

@task
def transform(data):
    return {**data, "clean": True}

@task
def load(data):
    print(f"Loading {data['rows']} rows")

load(transform(extract()))
```
- **Bubbles:**
  - an: "one line sets the order and passes the data."
  - tuan: "small data only. more on that later."

#### 1-09-fan-out-fan-in.js
- **Reader gets:** `>>` sets order without passing data, and a list lets tasks run side by side.
- **Caption:** "bookings and listings can be cleaned at the same time. load waits for both."
- **People:** an (right), linh (left).
- **Draw:** A diamond: box `extract` on top, arrows to `clean_bookings` and `clean_listings` side by side, arrows from both to `load`. Label "fan-out" at the top split and "fan-in" at the bottom join. Under it the code below in an editor window. Violet behind the two middle boxes.
```py
extract() >> [clean_bookings(), clean_listings()] >> load()
```
- **Bubbles:**
  - linh: "two at once? so it's faster?"
  - an: "yes, and load still waits for both."

#### 1-10-top-level-code.js
- **Reader gets:** Code outside a task runs every time Airflow reads the file, so slow calls belong inside tasks.
- **Caption:** "tuan is not happy. one line in an's file calls the payments API all day long."
- **People:** tuan (left, unsure), an (right, unsure).
- **Draw:** Two editor windows, one above the other. The first, marked with a cross, has the `requests.get` call at the top of the file; beside it a row of many small ticks with the label "runs on every read, about every 30 seconds". The second, marked with a tick, has the same call inside the task; beside it a single tick with the label "runs once, when the task runs". Violet behind the first `rates = ...` line.
```py
rates = requests.get("https://pay.example.com/rates")

@task
def transform():
    ...
```
```py
@task
def transform():
    rates = requests.get("https://pay.example.com/rates")
    ...
```
- **Bubbles:**
  - tuan: "airflow reads your file again and again. that line runs each time."
  - an: "so slow work goes inside the task."

#### 1-11-what-an-learned.js
- **Reader gets:** The five ideas of chapter 1 in one place.
- **Caption:** "what an learned"
- **People:** an (happy).
- **Draw:** A paper list with five lines: "cron knows the time, not the order", "a dag is tasks plus dependencies", "@dag and @task turn functions into a pipeline", ">> sets the order, a list runs side by side", "slow code goes inside tasks". Violet behind the second line.
- **Bubbles:**
  - an: "next: real systems, and real dates."

### Chapter 2: real systems, right dates

#### 2-01-opener.js
- **Reader gets:** Chapter 2 connects the dag to outside systems and gives each run the right date.
- **Caption:** `cChapter('chapter 2', 'real systems, right dates', 'connections, operators, and what "daily" means')`
- **People:** an.
- **Draw:** A doodle: a plug on a cable on the left, a calendar page "apr 5" on the right, the dag's three boxes between them.
- **Bubbles:** none.

#### 2-02-variables-connections.js
- **Reader gets:** Settings live in Variables, logins live in Connections, and the dag file holds only their names.
- **Caption:** "the payments API needs a password. it must not sit in the code."
- **People:** tuan (left), an (right).
- **Draw:** Two cards from the UI. Card 1 "Admin > Variables": `min_rows` = `100`, grey label "a setting". Card 2 "Admin > Connections": Connection Id `payments_api`, Connection Type HTTP, Host `pay.example.com`, Schema `https`, Password `******`, grey label "a login". Under them the code below in an editor window, with arrows from each name to its card. Violet behind `payments_api` in the code.
```py
@task
def check():
    limit = int(Variable.get("min_rows", default="1"))
    conn = BaseHook.get_connection("payments_api")
```
- **Bubbles:**
  - tuan: "passwords go in connections, never in the file."
  - an: "the code only knows the name."

#### 2-03-operators.js
- **Reader gets:** An operator is a ready-made task, and there are three kinds: do something, move data, wait.
- **Caption:** "an does not have to write every task. airflow ships with ready-made ones."
- **People:** an (right).
- **Draw:** Three boxes in a row with a doodle each. "action: do something" (a terminal; `BashOperator`, `PythonOperator`). "transfer: move data" (two buckets and an arrow; `S3ToGCSOperator`). "sensor: wait for something" (an eye and a file; `FileSensor`). Below, the code in an editor window and the grey note "@task is a PythonOperator in short form". Violet behind `BashOperator` in the code.
```py
hello = BashOperator(
    task_id="hello",
    bash_command='echo "Hello from Bash"',
)
```
- **Bubbles:**
  - an: "so my @task functions were operators all along."

#### 2-04-hooks.js
- **Reader gets:** A hook reads the connection and talks to the outside system, so the task never handles the URL or the password.
- **Caption:** "how does a task reach the payments API? through a hook."
- **People:** tuan (left), an (right).
- **Draw:** A chain of four boxes with arrows: "task `fetch`", "`HttpHook`", "connection `payments_api`" (sitting under the hook, joined by a short arrow, labelled "host + password"), and "`https://pay.example.com/payments`". Under it the code. Violet behind the `HttpHook` box.
```py
@task
def fetch():
    hook = HttpHook(method="GET", http_conn_id="payments_api")
    response = hook.run("/payments")
    print(response.status_code)
```
- **Bubbles:**
  - tuan: "the hook knows how to connect."
  - an: "and my task only says what it wants."

#### 2-05-custom-operator.js
- **Reader gets:** When nothing fits, write your own: the hook knows how to connect, the operator decides what to do.
- **Caption:** "nobody ships a check for an's tables. so an writes one, once, for every dag."
- **People:** an (left), tuan (right).
- **Draw:** An editor window with the code below. Beside the first class the grey note "how to connect", beside the second "what to do". Under it a small task box `check_bookings` with a cross and the log line `ValueError: bookings has 42 rows`, and the grey note "min_rows=100". Violet behind the `raise` line.
```py
class WarehouseHook(BaseHook):
    def count(self, table): ...

class DataQualityOperator(BaseOperator):
    def __init__(self, table, min_rows=1, **kwargs):
        super().__init__(**kwargs)
        self.table = table
        self.min_rows = min_rows

    def execute(self, context):
        n = WarehouseHook().count(self.table)
        if n < self.min_rows:
            raise ValueError(f"{self.table} has {n} rows")
```
- **Bubbles:**
  - an: "42 bookings in a day? something is broken."
  - tuan: "raise an error and the task fails. good."

#### 2-06-xcom.js
- **Reader gets:** XCom passes small values between tasks through the metadata db, so pass a file path, not the file.
- **Caption:** "tasks do not share memory. a returned value travels through XCom."
- **People:** tuan (left, unsure), an (right).
- **Draw:** Boxes `extract` and `transform` with the cylinder "metadata db" below and between them. An arrow down from `extract` ("push") and up to `transform` ("pull"). Beside the cylinder one row: `extract | return_value | s3://homestay/raw/2026-04-04.csv`. Lower, two small examples: a tick at "a path, a count, a status", a cross at "a whole table of 10,000 rows". Violet behind the path in the row.
```py
@task
def extract():
    path = "s3://homestay/raw/2026-04-04.csv"
    return path
```
- **Bubbles:**
  - tuan: "that database runs all of airflow. don't fill it with tables."
  - an: "i'll pass the path, not the file."

#### 2-07-cron-schedule.js
- **Reader gets:** A cron string has five fields and Airflow reads it in UTC unless you set a timezone.
- **Caption:** "linh wants the numbers at 6 in the morning. at 6 they are not there."
- **People:** linh (left, unsure), an (right).
- **Draw:** Large in the middle: `0 6 * * *` with a line from each field to its name: "minute", "hour", "day of month", "month", "day of week". Below it two clocks: "06:00 UTC" and "13:00 in hanoi" with an equals sign between them. Under that the fix as code. Small grey line: "@daily is short for 0 0 * * *". Violet behind the `tz=...` part.
```py
@dag(
    schedule="0 6 * * *",
    start_date=pendulum.datetime(
        2024, 1, 1, tz="Asia/Ho_Chi_Minh"
    ),
)
```
- **Bubbles:**
  - linh: "the report came at 1 pm."
  - an: "airflow's clock is UTC. i have to say hanoi."

#### 2-08-data-interval.js
- **Reader gets:** A run can own a window of time, start included and end not, so every row belongs to exactly one run.
- **Caption:** "the run on april 5 does not load april 5. it loads the day that just ended."
- **People:** an (right), tuan (left).
- **Draw:** Grey note at the top: "all times in UTC here". The four rows of the sample table (id, user_id, listing_id, created_at). A bracket around rows 9002 and 9003 labelled "the run of 2026-04-05 06:00". Row 9001 has the grey label "the run before", row 9004 "the next run". Below, the code. Small grey line at the bottom: "a plain cron string has no window: start and end are the same". Violet behind rows 9002 and 9003.
```py
schedule=CronDataIntervalTimetable(
    "0 6 * * *", timezone="UTC"
)
```
```text
WHERE created_at >= data_interval_start
  AND created_at <  data_interval_end
```
- **Bubbles:**
  - tuan: "why < and not <= at the end?"
  - an: "so no booking is counted twice."

#### 2-09-catchup.js
- **Reader gets:** With catchup on, Airflow creates one run for every window missed since the start date.
- **Caption:** "an switches on nightly_revenue on april 13. its start date is april 10."
- **People:** an (right).
- **Draw:** Two rows of day boxes for `nightly_revenue`, each box labelled with the day it covers: apr 10, apr 11, apr 12. Row 1 `catchup=True`: all three boxes have a tick, label "3 runs". Row 2 `catchup=False`: the first two are dashed and grey with "no run", only apr 12 has a tick, label "1 run". Grey notes: "one run per day, midnight to midnight" and "False is the default in airflow 3". Below, a small warning: "start date years ago + catchup=True = a flood of runs". Violet behind `catchup=True`.
- **Bubbles:**
  - an: "true fills the gap. false starts from the latest day."

#### 2-10-backfill.js
- **Reader gets:** A backfill re-runs a chosen range of past days, and it is safe only if a re-run replaces its day instead of adding to it.
- **Caption:** "a bug! april 14 to 16 counted cancelled bookings. the fix is easy. the past is not."
- **People:** linh (left), an (right).
- **Draw:** A dialog from the UI titled "Run Backfill - nightly_revenue": From `2026-04-14`, To `2026-04-16`, "Reprocess Behavior: All Runs" selected, button "Run Backfill". Beside or under it the same thing as a command. Below, a table of days 14, 15, 16 where each old number is struck out and replaced, with the label "re-run replaces the day" and a tick, and next to it "re-run adds rows" with a cross. Violet behind the three days.
```sh
airflow backfill create --dag-id nightly_revenue \
  --from-date 2026-04-14 --to-date 2026-04-16 \
  --reprocess-behavior completed
```
- **Bubbles:**
  - linh: "can you fix the old days too?"
  - an: "three days, three runs. each one replaces its own day."

#### 2-11-what-an-learned.js
- **Reader gets:** The five ideas of chapter 2 in one place.
- **Caption:** "what an learned"
- **People:** an (happy).
- **Draw:** A paper list with five lines: "logins live in connections, not in code", "operator: what to do. hook: how to connect", "XCom carries small values, not tables", "cron is in UTC unless you say so", "a run owns a window, and a re-run replaces it". Violet behind the last line.
- **Bubbles:**
  - an: "it runs on time. but what if the data is late?"

### Chapter 3: wait, choose, fail well

#### 3-01-opener.js
- **Reader gets:** Chapter 3 is about pipelines that wait, choose a path and handle failure.
- **Caption:** `cChapter('chapter 3', 'wait, choose, fail well', 'real life is late, messy and sometimes down')`
- **People:** an (thinking).
- **Draw:** A doodle: one box, an arrow that splits in two, one end with a tick and the other with a dashed box.
- **Bubbles:** none.

#### 3-02-params.js
- **Reader gets:** A dag can be run by hand, and params turn its inputs into a form with types and defaults.
- **Caption:** "bao wants a report right now, for one city. an gives bao a form."
- **People:** bao (left), an (right).
- **Draw:** A dialog titled "Trigger city_report" with one field "city" holding `Hanoi`, the help text "which city to report" and a button "Trigger". Under it the code. Grey note at `schedule=None`: "runs only when someone or something starts it". Violet behind the field.
```py
@dag(
    schedule=None,
    params={
        "city": Param("Hanoi", type="string",
                      description="which city to report"),
    },
)
def city_report(): ...
```
- **Bubbles:**
  - bao: "i pick a city and press trigger?"
  - an: "yes. a wrong type is refused before the run starts."

#### 3-03-sensor.js
- **Reader gets:** A sensor is a task that waits for something, checking again and again until it is there or time runs out.
- **Caption:** "hoa uploads the city sheet every morning. nobody knows exactly when."
- **People:** hoa (left), an (right).
- **Draw:** A timeline with an eye every step: "06:00 no", "06:01 no", "06:02 no", then "06:03 yes", then a box `load_sheet` starting. Under it the code. Two grey notes: "check every 60 seconds", "give up after an hour". Small line: "reschedule: free the slot between checks. poke: keep it." Violet behind `mode="reschedule"`.
```py
wait_for_sheet = FileSensor(
    task_id="wait_for_sheet",
    filepath="/data/city_sheet.csv",
    mode="reschedule",
    poke_interval=60,
    timeout=3600,
)
wait_for_sheet >> load_sheet()
```
- **Bubbles:**
  - hoa: "sorry, traffic! it's uploaded now."
  - an: "no problem. the sensor was waiting."

#### 3-04-assets.js
- **Reader gets:** One dag says which data it updates, and another dag runs whenever that data is updated, with no clock.
- **Caption:** "when should the report run? not at 7. when the bookings are ready."
- **People:** linh (left), an (right).
- **Draw:** Left dag box `bookings_daily` with the task `load`, right dag box `revenue_report`. Between them a data drum labelled `s3://homestay/bookings/` with "updated!" on it. Arrow into the drum "load succeeds", arrow out "starts the report". Under them the code. Violet behind the drum. Blue: the arrow out of the drum.
```py
bookings = Asset("s3://homestay/bookings/")

@task(outlets=[bookings])        # in bookings_daily
def load(): ...

@dag(schedule=[bookings])        # the other dag
def revenue_report(): ...
```
- **Bubbles:**
  - linh: "and if load fails?"
  - an: "then no update, and no report with old data."

#### 3-05-trigger-another-dag.js
- **Reader gets:** One dag can start another directly and wait for it to finish.
- **Caption:** "at month end, one dag has to start another and wait for the answer"
- **People:** tuan (left), an (right).
- **Draw:** Dag box `month_end` holding two tasks: `trigger_report`, then `send_email`. An arrow from `trigger_report` out to the dag box `commission_report`, and an arrow back labelled "done". `send_email` has the grey label "waits". Under them the code. Violet behind `wait_for_completion=True`.
```py
TriggerDagRunOperator(
    task_id="trigger_report",
    trigger_dag_id="commission_report",
    wait_for_completion=True,
)
```
- **Bubbles:**
  - tuan: "without the wait it starts the report and moves on."
  - an: "i want the email after the report. so i wait."

#### 3-06-dynamic-mapping.js
- **Reader gets:** `expand()` makes one task per item in a list, and the list is only read when the dag runs.
- **Caption:** "a new city opens every few weeks. an does not want to copy a task each time."
- **People:** linh (left), an (right).
- **Draw:** Box `get_cities` with the list `["Hanoi", "Da Nang", "Hue", "Da Lat"]`. Four arrows to four boxes: `process_city [0]` Hanoi, `[1]` Da Nang, `[2]` Hue, `[3]` Da Lat. The last one has the label "new!". Under it the code. Violet behind the fourth box.
```py
@task
def process_city(city):
    print(f"Processing {city}")

process_city.expand(city=get_cities())
```
- **Bubbles:**
  - linh: "we opened in da lat!"
  - an: "the dag made a fourth task by itself."

#### 3-07-branch-or-stop.js
- **Reader gets:** A branch chooses one path and skips the other, and a short circuit goes on or skips everything after it.
- **Caption:** "sometimes the right thing to do depends on the data"
- **People:** an (right).
- **Draw:** Two halves. Top, title "choose a path": `check_quality` to `route`, two arrows, one to `load` (dashed, "skipped"), one to `alert` (tick). Grey note at `route`: "found 3 rows with city Hanio". Its code beside it. Bottom, title "go on or stop": `has_new_rows` (label "returns False"), then `transform` and `load`, both dashed, "skipped". Its code beside it. Grey note: "skipped is not failed". Violet behind `return "alert"`.
```py
@task.branch
def route(bad_rows):
    if bad_rows > 0:
        return "alert"
    return "load"
```
```py
@task.short_circuit
def has_new_rows():
    return count_new_rows() > 0
```
- **Bubbles:**
  - an: "a branch returns the name of the next task."

#### 3-08-trigger-rules.js
- **Reader gets:** By default a task needs all tasks before it to succeed, and `all_done` lets a cleanup run whatever happened.
- **Caption:** "one task failed, so the cleanup never ran. the temp files are piling up."
- **People:** tuan (left, unsure), an (right).
- **Draw:** Two small graphs side by side with the same tasks: `load_payments` (cross) and `load_bookings` (tick), both with an arrow to `cleanup`. Left, "all_success (the default)": `cleanup` is grey with the state `upstream_failed`. Right, "all_done": `cleanup` has a tick. Below, a small table of rules: "all_success: every one succeeded", "all_done: every one finished", "one_failed: at least one failed", "none_failed: none failed, skips are fine". Then the code line. Do not mark the whole run as failed. Violet behind `trigger_rule="all_done"`.
```py
@task(trigger_rule="all_done")
def cleanup(): ...
```
- **Bubbles:**
  - tuan: "my disk is full of temp files."
  - an: "cleanup should run, pass or fail."

#### 3-09-retries.js
- **Reader gets:** Retries handle short outages, waiting longer each time, and a timeout stops a task that hangs.
- **Caption:** "3 in the morning. the payments API is down for a few minutes."
- **People:** an (right, happy), next to a window with a small moon.
- **Draw:** A timeline with three tries of the task `fetch`: "try 1" cross, a short gap, "try 2" cross, a longer gap, "try 3" tick. The gaps have the labels "wait" and "wait longer". Under it the code. Grey notes: "2 retries = 3 tries", "stop it if it hangs". Violet behind `retries=2`.
```py
@task(
    retries=2,
    retry_delay=timedelta(minutes=5),
    retry_exponential_backoff=True,
    execution_timeout=timedelta(minutes=30),
)
def fetch(): ...
```
- **Bubbles:**
  - an: "it fixed itself. a bug in my code would not."

#### 3-10-failure-callback.js
- **Reader gets:** A failure callback is a function that Airflow calls once a task has used up all its tries.
- **Caption:** "and when every try fails? somebody has to be told."
- **People:** an (right), hoa (left).
- **Draw:** Three crosses "try 1", "try 2", "try 3", then an arrow to a box `alert(context)`, then an arrow to a paper `failure.log` with the line `Task load failed`. Grey note under the tries: "not on each retry, only at the end". Under it the code. Violet behind the log line.
```py
def alert(context):
    task_id = context["task_instance"].task_id
    with open("failure.log", "a") as f:
        f.write(f"Task {task_id} failed\n")

@task(retries=2, on_failure_callback=alert)
def load(): ...
```
- **Bubbles:**
  - hoa: "you already know it failed?"
  - an: "yes. airflow told me before you did."

#### 3-11-what-an-learned.js
- **Reader gets:** The five ideas of chapter 3 in one place.
- **Caption:** "what an learned"
- **People:** an (happy).
- **Draw:** A paper list with five lines: "a sensor waits, an asset update starts a dag", "expand() makes one task per item", "a branch chooses, a short circuit stops", "all_done runs whatever happened", "retry short outages, then raise the alarm". Violet behind the first line.
- **Bubbles:**
  - an: "one machine is getting busy, though."

### Chapter 4: production

#### 4-01-opener.js
- **Reader gets:** Chapter 4 is about running many dags safely when the company depends on them.
- **Caption:** `cChapter('chapter 4', 'production', 'more machines, more rules, fewer surprises')`
- **People:** an, tuan.
- **Draw:** A doodle: one small machine box on the left, an arrow, four machine boxes on the right.
- **Bubbles:** none.

#### 4-02-celery.js
- **Reader gets:** With the CeleryExecutor the scheduler puts tasks in a queue and any number of worker machines take them.
- **Caption:** "forty dags, one machine. it is out of memory. so they add machines."
- **People:** tuan (left), an (right).
- **Draw:** "scheduler" to a box "redis" with the grey label "the queue", then to three machine boxes. Two are "worker, queue: default", the third is bigger, "worker, queue: high_memory". Arrow labels: "puts tasks in", "take tasks out". A small terminal: `$ docker compose up -d` with the grey note "starts all the parts, UI on http://localhost:8091". Under it the code. Violet behind the third worker. Blue: the arrow to the third worker.
```py
@task(queue="high_memory")
def load_big_file(): ...
```
- **Bubbles:**
  - tuan: "need more power? add another worker."
  - an: "and heavy tasks go to the big one."

#### 4-03-isolation.js
- **Reader gets:** Tasks that need different library versions can each get their own environment, or a whole pod.
- **Caption:** "the old report needs pandas 1. the new one needs pandas 2. they share one worker."
- **People:** an (left), tuan (right).
- **Draw:** Top: one worker box with `pandas==1.5.3` and `pandas==2.0.3` pushing against each other and a cross. Below, two answers side by side. "@task.virtualenv": a small box drawn around one task, "own python packages, built for the run". "KubernetesPodOperator": a bigger box, "own image, own memory, own pod", with the grey note "slower to start". Under them the code. Violet behind the `requirements` line.
```py
@task.virtualenv(requirements=["pandas==1.5.3"])
def old_report():
    import pandas as pd   # import inside the task
    ...
```
- **Bubbles:**
  - an: "each report gets its own pandas."
  - tuan: "and a pod if it needs its own machine rules."

#### 4-04-pools.js
- **Reader gets:** A pool has a fixed number of slots, so only that many tasks can use a shared system at the same time.
- **Caption:** "more workers, more queries, all at once. tuan's app db is sweating again."
- **People:** tuan (left, unsure), an (right).
- **Draw:** A box "app_db_pool, 2 slots" with two slots. In them `copy_bookings` and `copy_listings`, both "running". Outside, `copy_payments`, "waiting". An arrow from the pool to a cylinder "app db". Below, the command and the code. Grey note: "create the pool first. without it the task never starts". Violet behind the waiting task.
```sh
airflow pools set app_db_pool 2 "protect the app db"
```
```py
@task(pool="app_db_pool")
def copy_payments(): ...
```
- **Bubbles:**
  - tuan: "two at a time. that's my limit."
  - an: "the pool counts across all dags."

#### 4-05-slots-and-priority.js
- **Reader gets:** A heavy task can take more than one slot, and priority decides who goes first when tasks wait.
- **Caption:** "one task is heavy and must go first. the other one can wait."
- **People:** an (right), bao (left).
- **Draw:** The same 2-slot pool drawn at two moments. "first": `full_export` fills both slots, `quick_check` waits outside. "then": `quick_check` in one slot, the other slot empty. Labels on `full_export`: "takes 2 slots", "priority 10". Label on `quick_check`: "1 slot, priority 1". Under it the code. Grey note: "priority orders the line. it does not add slots". Violet behind `priority_weight=10`.
```py
@task(pool="app_db_pool", pool_slots=2, priority_weight=10)
def full_export(): ...

@task(pool="app_db_pool")
def quick_check(): ...
```
- **Bubbles:**
  - bao: "why is quick_check waiting?"
  - an: "full_export has the higher number, and needs both slots."

#### 4-06-limits.js
- **Reader gets:** A dag can limit how many of its runs are active, and how many tasks run at once inside each run.
- **Caption:** "bao pressed trigger five times. just to be sure."
- **People:** bao (left), an (right).
- **Draw:** Five run boxes for `city_report`: runs 1 and 2 "running", runs 3, 4 and 5 "waiting". Inside run 1, a row of small task squares with 8 filled and a few empty. Under it the code with two grey notes: "at most 2 runs", "at most 8 tasks in each run". One more line: "2 runs x 8 tasks = never more than 16 at once". Small grey line: "a backfill has its own limit: --max-active-runs". Violet behind `max_active_runs=2`.
```py
@dag(
    schedule=None,
    max_active_runs=2,
    max_active_tasks=8,
)
def city_report(): ...
```
- **Bubbles:**
  - bao: "i clicked it five times. is that bad?"
  - an: "not any more. two run, three wait."

#### 4-07-deferrable.js
- **Reader gets:** A deferrable sensor hands its waiting to the triggerer, so it does not hold a worker slot while it waits.
- **Caption:** "hoa's sheet is six hours late. who sits and waits for it?"
- **People:** an (right), tuan (left).
- **Draw:** Three timelines of six hours, one under the other, showing when a worker slot is used. "poke": one solid bar all the way. "reschedule": many short marks. "deferrable": one short mark at the start and one at the end, with a dashed line between them labelled "the triggerer watches". Under it the code. Grey note: "needs the triggerer running". Violet behind the third timeline.
```py
FileSensor(
    task_id="wait_for_sheet",
    filepath="/data/city_sheet.csv",
    deferrable=True,
)
```
- **Bubbles:**
  - tuan: "one small process can watch many files."
  - an: "and the workers do real work."

#### 4-08-secrets-backend.js
- **Reader gets:** Airflow can fetch logins from a central vault, and the dag code stays the same.
- **Caption:** "the company now keeps all its passwords in one vault. airflow can read it."
- **People:** tuan (left), an (right).
- **Draw:** The code line at the top. Under it a line of three doors, checked from left to right: "1 secrets backend" (a vault, grey label "for example AWS Secrets Manager"), "2 environment variable" (`AIRFLOW_CONN_PAYMENTS_API`), "3 metadata db" (a cylinder). At door 1 a tick, "found, stop here". Doors 2 and 3 are grey, "not asked". Under the vault the secret's name: `airflow/connections/payments_api`. Violet behind door 1.
```py
BaseHook.get_connection("payments_api")
```
- **Bubbles:**
  - tuan: "i change the password in one place."
  - an: "and my dag doesn't change at all."

#### 4-09-unit-tests.js
- **Reader gets:** Logic in a plain function can be tested in a moment, with no scheduler and no database running.
- **Caption:** "an wants to find mistakes before tuan's servers do"
- **People:** an (right, thinking).
- **Draw:** An editor window titled `test_prices.py` with the code below. Next to or under it a terminal with the command and `2 passed`. Three crossed-out grey boxes under "not needed:": "scheduler", "metadata db", "worker". A list of two more checks: "does the dag file import?", "does the dag have 3 tasks?". Violet behind `2 passed`.
```py
def clean_price(price):
    return float(price.replace("$", "").replace(",", ""))

def test_symbol():
    assert clean_price("$10.99") == 10.99

def test_comma():
    assert clean_price("$1,234.56") == 1234.56
```
```sh
$ pytest test_prices.py
```
- **Bubbles:**
  - an (thought, `think:true`): "but the city sheet has 12,5. that would become 125. one more test!"

#### 4-10-observability.js
- **Reader gets:** The UI answers the morning questions: what ran, what failed, how long it took, and why.
- **Caption:** "monday, 7 am. one page tells an how the night went."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** A browser window titled `http://localhost:8091` with the run list of `bookings_daily` (table below, with tick or cross). An arrow from the failed row to a log panel with the line `ConnectionError: pay.example.com`. Three short questions with a line to the place that answers them: "did it run?" (state), "is it getting slower?" (duration), "why did it fail?" (log). Violet behind the failed row.
```text
run after     state     duration
2026-04-27    success   4 min
2026-04-26    success   4 min
2026-04-25    failed    18 min
2026-04-24    success   3 min
```
- **Bubbles:**
  - linh: "my dashboard was ready before my coffee."
  - an: "and when it isn't, i know why."

#### 4-11-what-an-learned.js
- **Reader gets:** The five ideas of chapter 4 in one place.
- **Caption:** "what an learned"
- **People:** an (happy).
- **Draw:** A paper list with five lines: "celery: more machines take tasks from a queue", "pools protect shared systems", "limits stop one dag from taking everything", "long waits belong to the triggerer", "test the logic, then read the logs". Violet behind the second line.
- **Bubbles:**
  - an: "i sleep at night now. so do the scripts."

### Epilogue

#### 5-01-the-same-morning.js
- **Reader gets:** The same three steps as page 1-02 now run in order, wait for late data, retry and report, so nobody has to watch them.
- **Caption:** "the same three steps as before. but now they know about each other."
- **People:** linh, tuan, an, hoa, bao in a row, scale about 0.5, all happy.
- **Draw:** Above the people, two rows. "before": three loose papers `extract.py`, `transform.py`, `load.py` with three clocks, in grey. "after": boxes `extract`, `transform`, `load` with arrows, ticks on all three, and small notes with a line to the graph: "waits for late files", "retries", "calls me if it fails". Violet behind the "after" row.
- **Bubbles:**
  - linh: "what broke last night?"
  - an: "nothing you had to know about."

#### 5-02-the-end.js
- **Reader gets:** The story is over, and the reader can build these dags in the Airflow course by asking Mark for access.
- **Caption:** "you have seen every idea once. now build them yourself."
- **People:** an (waving, happy).
- **Draw:** Large, "the end". Under it a rough box with the text: "the airflow course: write each of these dags on your own machine and check them as you go". Under the box, "ask Mark for access to the Airflow course". No URL and no repo name. Violet behind "ask Mark for access".
- **Bubbles:**
  - an: "start with first_dag. it's five minutes of python."
