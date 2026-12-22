# Comic brief: "dbt, drawn"

A 48-page comic that teaches dbt. It is one comic in a series that started with
`comics/analytics-stack/`, and it uses the same people, the same company and the same format:
portrait pages, one panel per page, a big narration line at the top, stick people talking in
speech bubbles, lots of white space, one idea per page. The drawing style is Mark's own (the
`draw-like-me` kit): ink on white, rough.js, Architects Daughter handwriting, a violet highlighter
and one blue accent.

This brief is self-contained. You do not need to read the course. Do not copy text, characters or
jokes from any book or other comic.

## Files

- Page scripts: `comics/dbt/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/dbt/src/2-04-fact-table.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
  Use the exact file names in the page list below.
- Each script writes `comics/dbt/images/<same name>.png`. The PDF binds the PNGs in file-name order.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/dbt/images/2-04-fact-table.png
// kit: tools/comic-kit.js
// Reader gets: <the "Reader gets" sentence of this page, copied from the page list>
```

- Work from the repo root. Render only your own files, with Node 22 (the
  default `node` is 18, which Playwright refuses):

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/dbt/src/2-*.js
```

  Never run `tools/render.mjs` with no arguments: that re-renders every deck slide and every comic.
  If `tools/node_modules` is missing, run `npm install` in `tools/`. It is gitignored.

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is
  `comics/analytics-stack/images/0-02-cast.png`). For a page with a table and code, look at
  `comics/analytics-stack/src/1-04-one-booking.js`.

## Helpers

From `tools/render.mjs` (see `tools/README.md`): `rect ell line curve arrow highlight text
signature person lines cyl frame`, colours `INK GREY BLUE VIOLET`, canvas size `W H`.

- `lines(arr, x, y, size, lh)` draws code or terminal output and keeps leading spaces.
- `frame(x, y, w, h, 'editor'|'terminal'|'browser', title)` draws a window and returns the y where
  its content starts. Use `editor` with the file name as title, `terminal` for commands.
- `cyl(x, y, w, h)` draws a database.
- `person(x, gy, {s, pose, mood, look, to})`: pose `rest`, `wave`, `think`, `point`; mood `happy`,
  `neutral`, `unsure`; look -1 or 1.

From `tools/comic-kit.js` (read it, it is short):

| Helper | Use |
| --- | --- |
| `cCaption(s, y, {size, maxW})` | Narration at the top of the page. Wraps by itself. Returns the y below it. |
| `cBubble(s, cx, cy, {to, size, maxW, think})` | Speech bubble with a tail to `to`. `think:true` for a thought. |
| `cLabel(s, x, y, {side})` | A short dash and a name next to a person: `cLabel('an', x, y)`. |
| `cChapter(label, title, sub)` | The top of a chapter opener page. Returns the y below it. It already uses the page's one violet swipe. |
| `cWrap(s, maxW, size)` | The wrapping the others use, for your own multi-line text. |

Do not redeclare any helper or kit name in a page (it throws "already declared"). Do not edit
`render.mjs`, `comic-kit.js`, this brief, or another chapter's files. If you need a small helper, declare
it inside your page with a name nobody else uses. Browser globals clash too: never declare `top`,
`window`, `document` or `location`.

Code with `{{ }}`, backticks or `$` goes in normal quoted JS strings, not in template literals.

## Page rules

1. 1500x2000. One beat per page. Most pages: a caption at the top (1 to 3 lines, size 60 to 70),
   a scene with one to three people, and one to three speech bubbles.
2. People only via `person()`. Typical scale `s` 0.55 to 0.85, ground line `gy` about 1550 to 1890.
   The figure's hair top is at `gy-790*s`; point bubble tails there.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case (code, table names, column names and data keep their casing).
   Smallest text 38px. Captions 60 to 70px, bubbles 44 to 52px, code 40 to 46px.
6. Real data on screens and papers: draw the rows, numbers and SQL given in this brief. The data must
   be correct and match this brief exactly. Do not invent rows, options or commands.
7. One violet `highlight()` per page at most, behind the data that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). Each page
   below names both. "None" means leave it out.
8. No logos: write a tool name by hand in a rough box.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is: an opener page (`cChapter`, then a small doodle), 9 story pages, and a last
    page "what an learned" that recaps the chapter in 5 short lines.
11. Code uses straight quotes (`'` and `"`) and two-space or four-space indents as shown. Curly quotes
    are for speech only. At 40px a full-width line holds about 60 characters: every snippet below is
    already cut to fit. Do not re-wrap code.
12. Where a page has a lot of code, put it in the upper half (y 320 to 1000), and use smaller people
    (`s` 0.5 to 0.58) with their bubbles below the code.
13. Terminal output below is trimmed: timestamps, line counters and dotted fill are removed, the
    long `accepted_values_...` test name is cut short, and some columns of `dbt show` are left out.
    Keep it that way.
    Never add a duration or a version that this brief does not give.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble or a window, bubbles overlapping faces or each
other, a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent data.
Compare every code line and table row with this brief, character by character.
Re-render until clean (usually two passes).

## Story

The company runs a small homestay booking app in Hanoi. Guests book listings, and every booking is a
row in the app database. In the first comic, an collected all the data into one warehouse and wrote
queries that give clean numbers. This comic starts one step later: those queries are a folder of
loose SQL scripts that an runs by hand each morning, in the right order, from memory. Then one
morning the order is wrong. An needs dbt.

All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | In this comic |
| --- | --- | --- |
| an | analyst | The main character. Learns dbt, one idea per page. On almost every page. |
| tuan | engineer | Built the app and owns its database. Loads the raw data. Reviews an's changes. |
| linh | founder | Asks the business questions. Not technical. Wants the numbers to be right every morning. |
| hoa | marketing lead | Uses the bookings dashboard every day (chapters 3 and 4). |
| bao | sales lead | His team changes booking statuses in the app; he asks for a revenue list (chapters 2 and 4). |

Never write "he" or "she" for an; write "an" or "they".

The arc:

1. **From scripts to a project.** The script order breaks. An starts a dbt project on a laptop, with a
   small practice warehouse, and builds two models. Ends with: dbt knows the build order.
2. **Layers and tests.** An builds staging, intermediate and mart models. A typing mistake gets into
   the data, and a test stops it before it reaches linh. Ends with: the numbers can be trusted.
3. **Big tables, shared logic.** The real table is far bigger, bookings change after they are made,
   and logic gets copied around. An learns materializations, snapshots, macros and packages. Ends
   with: the project is fast and tidy, but it still runs only on an's laptop.
4. **Into production.** Finer tests, a look inside dbt, pull requests, a prod target, and one model
   that bao and hoa use. Ends with: it runs each night without an.

Each chapter opens so that a reader who starts there can follow it.

## Sample data

Every command, file and output in this section was run with dbt-core 1.11.8 and dbt-duckdb 1.10.1 (the
versions the course installs), on this data. The dates on the snapshot page (3-06) are story dates: a
real run writes the time of the run. The pull request steps (4-07), the nightly schedule and
`dbt docs serve` are described, not run. Copy everything exactly as given.

The course teaches the same files with a small shop: orders and customers. This comic uses
bookings and users instead. The project layout, commands and SQL shapes are the course's.

### Raw tables (what tuan's script loads)

`raw_users`

| id | first_name | last_name |
| --- | --- | --- |
| 3 | Lan | P. |
| 5 | Mai | T. |
| 7 | Duc | N. |
| 12 | Khoa | L. |

`raw_bookings` (row 44 is the one from the first comic)

| id | user_id | listing_id | created_at | status | updated_at |
| --- | --- | --- | --- | --- | --- |
| 42 | 3 | 2 | 2020-01-03 | completed | 2020-01-04 |
| 43 | 12 | 8 | 2020-01-04 | paid | 2020-01-04 |
| 44 | 5 | 2 | 2020-01-04 | pending | 2020-01-04 |
| 45 | 7 | 3 | 2020-01-05 | cancelled | 2020-01-05 |
| 46 | 12 | 8 | 2020-01-05 | paid | 2020-01-05 |

`raw_payments` (from the payment company; `amount` is in cents)

| id | booking_id | payment_method | amount |
| --- | --- | --- | --- |
| 101 | 42 | credit_card | 4000 |
| 102 | 43 | credit_card | 1500 |
| 103 | 43 | bank_transfer | 3000 |
| 104 | 46 | credit_card | 6000 |

### How the data changes during the story

| When | Change | Used on |
| --- | --- | --- |
| chapters 1 and 2 | the 5 bookings and 4 payments above | all of 1 and 2 |
| page 2-08 only | booking 46 has the typo `payed`; tuan fixes it at once | 2-08 |
| 2020-01-06 | new booking 47: user 3, listing 8, `paid`, updated 2020-01-06; payment 106, 6000 cents | 3-04 on |
| 2020-01-07 | booking 44 goes from `pending` to `paid`, updated 2020-01-07; payment 105, 4000 cents | 3-05 on |
| 2020-01-09 | booking 43 goes from `paid` to `completed` | 3-06 on |
| page 3-03 only | `int_booking_payments` is ephemeral. an removes the line afterwards, so it is a view again from 3-04 on | 3-03 |
| page 4-02 only | booking 47 is `on_hold` for a moment, then `paid` again | 4-02 |

### Built tables

`int_booking_payments` in chapter 2:

| booking_id | total_amount | payment_count |
| --- | --- | --- |
| 42 | 40 | 1 |
| 43 | 45 | 2 |
| 46 | 60 | 1 |

`fct_bookings` in chapter 2 (`payment_count` also exists; leave it out if there is no room):

| booking_id | first_name | created_at | status | amount |
| --- | --- | --- | --- | --- |
| 42 | Lan | 2020-01-03 | completed | 40 |
| 43 | Khoa | 2020-01-04 | paid | 45 |
| 44 | Mai | 2020-01-04 | pending | 0 |
| 45 | Duc | 2020-01-05 | cancelled | 0 |
| 46 | Khoa | 2020-01-05 | paid | 60 |

`fct_bookings` in chapter 4: 42 Lan completed 40, 43 Khoa completed 45, 44 Mai paid 40,
45 Duc cancelled 0, 46 Khoa paid 60, 47 Lan paid 60.

`mart_user_revenue` in chapter 4:

| first_name | lifetime_revenue | lifetime_bookings |
| --- | --- | --- |
| Khoa | 105 | 2 |
| Lan | 100 | 2 |
| Mai | 40 | 1 |
| Duc | 0 | 1 |

### The project

```
dbt_project/
  dbt_project.yml
  profiles.yml
  models/
    staging/       stg__users  stg__bookings  stg__payments
    intermediate/  int_booking_payments
    marts/         dim_users  fct_bookings
  seeds/  tests/  macros/  snapshots/  analyses/
```

The staging names have two underscores (`stg__bookings`); the others have one (`fct_bookings`).

The dependency graph (the DAG), used on several pages. Every arrow is a `source()` or a `ref()`:

```
raw_users    -> stg__users    -> dim_users
                stg__users    -> fct_bookings
raw_bookings -> stg__bookings -> fct_bookings
raw_payments -> stg__payments -> int_booking_payments -> fct_bookings
```

### Facts to keep straight

- dbt does not store data and does not run queries itself. It sends SQL to the warehouse.
- dbt does not load the raw data. Something else does (here, tuan's Python script).
- A dbt test passes when its query returns 0 rows.
- `dbt build` runs seeds, models, snapshots and tests in dependency order. When a test with the normal
  severity (`error`) fails, everything downstream of it is skipped.
- `dbt run` builds only models. It does not run tests.
- A view stores the query. A table stores the rows. An ephemeral model stores nothing: its SQL is
  pasted into the models that use it.
- `merge` needs `unique_key` to know which row to update.
- DuckDB is a warehouse in one file on the laptop. No server, no cloud account.

## Page list

48 pages. "Highlight" is the one violet swipe, "Blue" the one blue accent. `|` separates bubbles.

### Front matter

#### `0-01-cover.js`
- Reader gets: this is a comic about dbt: a pile of loose SQL scripts on top, one ordered project at the bottom.
- Caption: no `cCaption`. Title in the middle, size about 112: "dbt," then "drawn". Under it, grey, 56: "a comic in four chapters".
- Who: an, small, bottom right, pointing at the tidy graph, label "an".
- Drawn: top third: five loose paper sheets at slightly different heights, overlapping a little, each with a file name: `users.sql`, `bookings_v2.sql`, `payments_new.sql`, `revenue_final.sql`, `revenue_final2.sql`. Grey question marks between them. Bottom third: a tidy left-to-right graph of four boxes: `raw_bookings`, `stg__bookings`, `fct_bookings`, then a small browser window with four bars. Look at `comics/analytics-stack/src/0-01-cover.js` for the layout.
- Highlight: behind the word "dbt". Blue: the arrow into `fct_bookings`.
- Bubbles: none.

#### `0-02-cast.js`
- Reader gets: who the five people are, and what each of the four chapters covers.
- Caption: "the team at a small homestay booking app in hanoi"
- Who: linh, tuan, an, hoa, bao in a row, `s` about 0.5, spacing about 270px. Under each: the name (56) and the role in grey (40): founder, engineer, analyst, marketing, sales.
- Drawn: under or above the row, a contents list in 46px: "1  from scripts to a project", "2  layers and tests", "3  big tables, shared logic", "4  into production".
- Highlight: behind the name "an" text only, not the figure. Blue: none.
- Bubbles: an: "my sql works. i just have too many files of it."

### Chapter 1: from scripts to a project

#### `1-01-opener.js`
- Reader gets: chapter 1 turns a folder of hand-run SQL scripts into one dbt project.
- Caption: `cChapter('chapter 1', 'from scripts to a project', 'an has clean numbers, a folder of sql files,\nand a morning routine that breaks.')`
- Who: an, small, bottom left, thinking.
- Drawn: a folder box labelled "sql scripts" with three sheets sticking out, an arrow, and a neat box labelled "dbt project" with three connected small boxes inside.
- Highlight: used by `cChapter`. Blue: the arrow.
- Bubbles: none.

#### `1-02-wrong-order.js`
- Reader gets: SQL scripts that depend on each other give wrong numbers when someone runs them in the wrong order.
- Caption: "every morning an runs four sql scripts by hand. today, in the wrong order."
- Who: linh (left, unsure), an (right, unsure).
- Drawn: four sheets in a column, each with a run number in a circle and the file name: 1 `clean_users.sql`, 2 `revenue.sql`, 3 `clean_bookings.sql`, 4 `clean_payments.sql`. Beside `revenue.sql`, in grey: "reads bookings and payments that were not cleaned yet". Small browser window: title "revenue", big text "yesterday's number".
- Highlight: behind `2 revenue.sql`. Blue: a curved arrow from sheet 2 to below sheet 4, meaning "should run last".
- Bubbles: linh: "this is the same number as yesterday. are you sure?" | an: "revenue ran too early. the order lives only in my head."

#### `1-03-the-t-in-elt.js`
- Reader gets: in extract, load, transform, dbt does only the transform step, with SQL inside the warehouse, and that step is an's job.
- Caption: "tuan knows a tool for this. it does one job: the T in ELT."
- Who: tuan (left), an (right).
- Drawn: three big boxes in a row: "E extract" (app db, payment company), "L load" (raw tables), "T transform" (clean tables). A warehouse outline (`rect` or wide `cyl`) goes around the load result and T. Under E and L: "tuan's job". Under T: "an's job, with dbt", and in grey "this job is called analytics engineer". Small grey line: "the tool finds, orders and runs an's sql".
- Highlight: behind "T transform". Blue: none.
- Bubbles: tuan: "i bring the raw data in. dbt never does that part." | an: "and i turn it into tables people can use. in sql."

#### `1-04-a-model-is-a-select.js`
- Reader gets: a dbt model is one SELECT in one .sql file; dbt wraps it in the create statement and the warehouse runs it.
- Caption: "a dbt model is one select, saved in one file. dbt writes the rest."
- Who: an, bottom centre or left, happy.
- Drawn: left editor titled `dim_users.sql`: `select` / `    user_id,` / `    first_name,` / `    last_name` / `from ...`. Middle: a box "dbt" with an arrow in and an arrow out. Right editor titled "what the warehouse gets": `create table dim_users as (` / `  select ...` / `)`. Right end: a cylinder "warehouse". Grey note: "dbt holds no data. the warehouse does the work."
- Highlight: behind `create table dim_users as (`. Blue: the arrow from dbt to the warehouse.
- Bubbles: an: "so i write the question, and never write create table again?"

#### `1-05-dbt-init.js`
- Reader gets: `dbt init` makes the project folder once, with a fixed place for each kind of file.
- Caption: "an installs dbt core, the free command-line version, and starts a project"
- Who: an (right).
- Drawn: terminal: `$ dbt init dbt_project` then `Your new dbt project "dbt_project" was created!`. Below it, the folder tree, 44px, with grey notes: `dbt_project.yml` "settings", `models/` "your selects", `seeds/` "small csv files", `tests/` "checks", `macros/` "reusable sql", `snapshots/` "history", `analyses/` "one-off queries".
- Highlight: behind `models/`. Blue: none.
- Bubbles: an: "every dbt project has the same folders. good, i can't get lost." | an: "i will live in models/." (thought)

#### `1-06-profiles-yml.js`
- Reader gets: `profiles.yml` tells dbt which warehouse to connect to, and `dbt debug` checks that the connection works.
- Caption: "the project says what to build. profiles.yml says where."
- Who: tuan (left), an (right).
- Drawn: editor titled `profiles.yml`: `dbt_project:` / `  target: dev` / `  outputs:` / `    dev:` / `      type: duckdb` / `      path: ../database/dev.duckdb` / `      threads: 4`. An arrow from the `path` line to a cylinder "dev.duckdb" with grey text "a practice warehouse in one file". Small terminal: `$ dbt debug` / `Connection test: [OK connection ok]` / `All checks passed!`.
- Highlight: behind `All checks passed!`. Blue: the arrow to the cylinder.
- Bubbles: tuan: "never put real passwords in git. here it's just a file path." | an: "when something breaks, dbt debug comes first."

#### `1-07-raw-data-lands.js`
- Reader gets: raw tables arrive in the warehouse before dbt starts, loaded by something else, and nobody cleans them on the way.
- Caption: "before dbt can transform anything, the raw data has to be there"
- Who: tuan (left, happy).
- Drawn: terminal: `$ python scripts/ingest_raw.py` / `Ingesting into database/dev.duckdb` / `  raw_users: 4 rows` / `  raw_bookings: 5 rows` / `  raw_payments: 4 rows` / `Done.` Below, the `raw_bookings` table with columns id, user_id, listing_id, created_at, status and all five rows.
- Highlight: behind row 44. Blue: none.
- Bubbles: tuan: "five bookings to practise on. i copy them as they are." | an: "perfect. cleaning is my part."
- Also on the page: an on the right.

#### `1-08-first-model.js`
- Reader gets: `dbt run` builds a model: the raw `id` column becomes `user_id` in a new view called `stg__users`.
- Caption: "an's first model: rename one column, and run it"
- Who: an (waving, happy).
- Drawn: editor titled `models/staging/stg__users.sql`: `select` / `    id as user_id,` / `    first_name,` / `    last_name` / `from main.raw_users`. Terminal: `$ dbt run --select stg__users` / `1 of 1 OK created sql view model main.stg__users` / `Done. PASS=1 WARN=0 ERROR=0 SKIP=0 NO-OP=0 TOTAL=1`. Small result table: user_id, first_name: 3 Lan, 5 Mai, 7 Duc, 12 Khoa.
- Highlight: behind `id as user_id,`. Blue: none.
- Bubbles: an: "the file name became the view name. and it's green!"

#### `1-09-source-and-ref.js`
- Reader gets: `source()` points to a raw table and `ref()` points to another model, and from those calls dbt works out the build order by itself.
- Caption: "an stops typing table names. source() and ref() tell dbt what comes first."
- Who: an (left, happy), tuan (right).
- Drawn: two short editors. `stg__users.sql`: `from {{ source('raw', 'raw_users') }}`. `dim_users.sql`: `from {{ ref('stg__users') }}`. Below them the graph: `raw_users` -> `stg__users` -> `dim_users`, with "source()" written on the first arrow and "ref()" on the second. Grey note under `raw_users`: "declared in _sources.yml, loaded by tuan". Grey note under the graph: "this map is called the DAG. arrows never loop back."
- Highlight: behind `ref('stg__users')`. Blue: the `ref()` arrow in the graph.
- Bubbles: an: "so dbt reads my files and finds the order?" | tuan: "yes. no more order in your head."

#### `1-10-folder-settings.js`
- Reader gets: one setting per folder in `dbt_project.yml` decides whether its models become views or tables.
- Caption: "one setting per folder: staging becomes views, marts become tables"
- Who: an (right).
- Drawn: editor titled `dbt_project.yml`: `models:` / `  dbt_project:` / `    staging:` / `      +materialized: view` / `    marts:` / `      +materialized: table`. Terminal: `$ dbt run` / `1 of 2 OK created sql view model main.stg__users` / `2 of 2 OK created sql table model main.dim_users`. Side notes in grey: "view: saves the query", "table: saves the rows".
- Highlight: behind `+materialized: table`. Blue: an arrow from `marts:` to the `sql table model` line.
- Bubbles: an: "stg__users first, then dim_users. i didn't say the order anywhere."

#### `1-11-what-an-learned.js`
- Reader gets: the five ideas of chapter 1 in one place.
- Caption: "chapter 1" (44, grey) and "what an learned" (90), as in the first comic's recap pages.
- Who: an, bottom left, waving.
- Drawn: five bullets, 50px: "dbt does the T: sql inside the warehouse." / "a model is one select in one file." / "profiles.yml says where. dbt debug checks it." / "raw data arrives first. dbt does not load it." / "source() and ref() give dbt the order."
- Highlight: behind the last bullet. Blue: none.
- Bubbles: an (thought): "next: all three raw tables, and a real revenue table."

### Chapter 2: layers and tests

#### `2-01-opener.js`
- Reader gets: chapter 2 builds models in layers and adds tests, so that bad data stops before it reaches people.
- Caption: `cChapter('chapter 2', 'layers and tests', 'an builds clean tables step by step,\nand teaches dbt to check them.')`
- Who: an, small, bottom right, waving.
- Drawn: three shelves, one above the other, labelled from the bottom up: "staging", "intermediate", "marts". A check mark beside each shelf.
- Highlight: used by `cChapter`. Blue: one arrow going up along the shelves.
- Bubbles: none.

#### `2-02-staging.js`
- Reader gets: each raw table gets one staging model that only renames and converts columns, for example cents into dollars.
- Caption: "one staging model per raw table. rename, convert, nothing else."
- Who: an (left).
- Drawn: editor titled `stg__payments.sql`: `select` / `    id as payment_id,` / `    booking_id,` / `    payment_method,` / `    amount / 100.0 as amount` / `from {{ source('payment_company', 'raw_payments') }}`. Below, two small tables with an arrow between: before `id 102, amount 1500`, `id 103, amount 3000`; after `payment_id 102, amount 15`, `payment_id 103, amount 30`. On the side in grey: "in chapter 1: one source, called raw", "now source homestay_app: raw_users, raw_bookings", "and source payment_company: raw_payments".
- Highlight: behind `amount / 100.0 as amount`. Blue: the arrow between the two small tables.
- Bubbles: an: "cents become dollars once, here. nobody has to remember it again."

#### `2-03-intermediate.js`
- Reader gets: an intermediate model changes what one row means: from one row per payment to one row per booking.
- Caption: "booking 43 was paid in two parts. an wants one row per booking."
- Who: an (right, thinking).
- Drawn: left table "stg__payments, one row per payment": booking_id, amount: 42 40, 43 15, 43 30, 46 60. Right table "int_booking_payments, one row per booking": booking_id, total_amount, payment_count: 42 40 1, 43 45 2, 46 60 1. Between them: `sum(amount)`, `count(*)`, `group by booking_id`. Note in grey: "4 rows in, 3 rows out".
- Highlight: behind the row `43 45 2`. Blue: the arrow from the two 43 rows to the one 43 row.
- Bubbles: an: "15 + 30 = 45. now each booking appears only once."

#### `2-04-fact-table.js`
- Reader gets: `fct_bookings` keeps one row per booking by joining only to tables that have one row per booking; joining raw payments would double booking 43.
- Caption: "the table everyone wants: one row per booking, with its money"
- Who: tuan (left), an (right).
- Drawn: editor titled `fct_bookings.sql` (trimmed): `from {{ ref('stg__bookings') }} b` / `left join {{ ref('stg__users') }} u` / `    using (user_id)` / `left join {{ ref('int_booking_payments') }} p` / `    using (booking_id)`. Below, the chapter 2 `fct_bookings` table, 5 rows. Beside it in grey: "joined to stg__payments instead: 6 rows. booking 43 twice."
- Highlight: behind `int_booking_payments`. Blue: none.
- Bubbles: tuan: "five bookings in the app. how many rows here?" | an: "five. i check that first, every time."

#### `2-05-dbt-build.js`
- Reader gets: `dbt build` builds everything in dependency order, and `+fct_bookings` means that model and everything before it.
- Caption: "one command builds all six models, in the right order"
- Who: an (left, happy).
- Drawn: terminal: `$ dbt build` / `OK created sql view model main.stg__users` / `OK created sql view model main.stg__bookings` / `OK created sql view model main.stg__payments` / `OK created sql view model main.int_booking_payments` / `OK created sql table model main.dim_users` / `OK created sql table model main.fct_bookings` / `Done. PASS=6 WARN=0 ERROR=0 SKIP=0 NO-OP=0 TOTAL=6`. Below, one line: `dbt build --select +fct_bookings`, with a grey note on the plus: "+ in front: everything it needs, too".
- Highlight: behind `PASS=6`. Blue: a circle around the `+`.
- Bubbles: an: "that was my whole morning routine. in one line."

#### `2-06-docs-and-names.js`
- Reader gets: dbt draws the map of the project for you, and the name prefixes stg, int, fct and dim say what each model is.
- Caption: "dbt draws the map. the names tell you what each box is."
- Who: linh (left), an (right).
- Drawn: small line above: `dbt docs generate` and `dbt docs serve`. A browser window with the full DAG from this brief: three raw boxes on the left, three staging boxes, `int_booking_payments`, then `dim_users` and `fct_bookings` on the right. Legend under it, 40px: "stg__ one per raw table", "int_ a step in between", "fct_ things that happen: bookings", "dim_ things that exist: users".
- Highlight: behind `fct_bookings` in the map. Blue: none.
- Bubbles: linh: "so this box is my bookings number?" | an: "yes. and you can see everything it comes from."

#### `2-07-built-in-tests.js`
- Reader gets: dbt has four built-in tests that you switch on in a yaml file next to the model: unique, not_null, accepted_values and relationships.
- Caption: "it all runs. but is it right? dbt has four tests built in."
- Who: an (right, thinking).
- Drawn: editor titled `_models.yml`: `- name: fct_bookings` / `  columns:` / `    - name: booking_id` / `      tests:` / `        - unique` / `        - not_null`. Below, four cards: "unique: no value twice", "not_null: no empty value", "accepted_values: only words from a list", "relationships: every user_id exists in dim_users". One terminal line: `PASS unique_fct_bookings_booking_id`.
- Highlight: behind `- unique` and `- not_null` as one swipe. Blue: none.
- Bubbles: an: "two short lines, and booking 43 can never sneak in twice."

#### `2-08-a-test-stops-it.js`
- Reader gets: when a test fails during `dbt build`, dbt skips every model after it, so the bad row never reaches the dashboard.
- Caption: "someone on the sales team types \"payed\". the next build says no."
- Who: bao (left, unsure), an (right, neutral).
- Drawn: small table: booking_id 46, status `payed`. Beside it: `values: [pending, paid, completed, cancelled, refunded]`, split over two lines if needed. Terminal: `$ dbt build --select stg__bookings+` / `OK created sql view model main.stg__bookings` / `FAIL 1 accepted_values_stg__bookings_status` / `SKIP relation main.fct_bookings` / `Done. PASS=4 WARN=0 ERROR=1 SKIP=5 NO-OP=0 TOTAL=10`.
- Highlight: behind `SKIP relation main.fct_bookings`. Blue: a circle around `payed`.
- Bubbles: bao: "one typo! does linh see a wrong number now?" | an: "no. dbt stopped before it touched her table."

#### `2-09-write-your-own-test.js`
- Reader gets: a dbt test is a query that looks for bad rows: zero rows back means pass, one or more means fail.
- Caption: "how does a test work? it looks for bad rows and hopes to find none."
- Who: an (left, happy), tuan (right).
- Drawn: editor titled `tests/assert_no_negative_payment_totals.sql` (38px title or shorten the window text to fit): `select booking_id, total_amount` / `from {{ ref('int_booking_payments') }}` / `where total_amount < 0`. Two outcomes below: an empty table with "0 rows = PASS", and a table with one row drawn as grey boxes "1 row = FAIL". Terminal line: `PASS assert_no_negative_payment_totals`.
- Highlight: behind "0 rows = PASS". Blue: none.
- Bubbles: tuan: "so finding nothing is good news?" | an: "exactly. any rule i can write in sql, i can test."

#### `2-10-seeds-and-analyses.js`
- Reader gets: a seed is a small csv file that dbt loads as a table, and an analysis is a saved query that dbt fills in but does not build.
- Caption: "two more folders: seeds for small lists, analyses for one-off questions"
- Who: linh (left), an (right).
- Drawn: left half titled `seeds/booking_status_descriptions.csv`: `status,description` / `pending,Booked but not paid yet` / `paid,Guest has paid` / `completed,The stay is over` / `cancelled,Booking was called off` / `refunded,Money went back to the guest`; under it `$ dbt seed` and "becomes a table". Right half titled `analyses/top_users_by_revenue.sql`: `select first_name,` / `  sum(amount) ...`; under it `$ dbt compile` and "becomes ready-to-paste sql, not a table". Stack the halves top and bottom if the width is too tight.
- Highlight: behind "becomes a table". Blue: none.
- Bubbles: linh: "what does \"pending\" mean again?" | an: "it's in a table now. booked, but not paid yet."

#### `2-11-what-an-learned.js`
- Reader gets: the five ideas of chapter 2 in one place.
- Caption: "chapter 2" and "what an learned", as on 1-11.
- Who: an and linh, small, bottom.
- Drawn: five bullets: "staging: one clean model per raw table." / "know what one row means before you join." / "dbt build runs and tests in order." / "a test looks for bad rows. zero is a pass." / "a failed test stops everything after it."
- Highlight: behind the last bullet. Blue: none.
- Bubbles: linh: "i trust the number now. can it be faster?"

### Chapter 3: big tables, shared logic

#### `3-01-opener.js`
- Reader gets: chapter 3 is about doing less work: building only what is new or changed, and writing shared logic once.
- Caption: `cChapter('chapter 3', 'big tables, shared logic', 'five practice bookings were easy.\nthe real table has 100 million.')`
- Who: an, small, bottom left, looking up.
- Drawn: a tiny table with 5 lines beside a very tall stack of rows that runs up the page, labelled "100M bookings", and "+10,000 a day" in grey.
- Highlight: used by `cChapter`. Blue: none.
- Bubbles: none.

#### `3-02-view-or-table.js`
- Reader gets: a view is cheap to build but does its work at each read; a table does the work once and is quick to read.
- Caption: "a view saves the question. a table saves the answer."
- Who: hoa (left, unsure), an (right).
- Drawn: two columns. "view": a sheet with `select ...`; "build: quick", "read: runs the query every time". "table": a grid of rows; "build: does all the work once", "read: quick". Under them, editor with one line at the top of a model file: `{{ config(materialized='table') }}` and a grey note: "one model can differ from its folder".
- Highlight: behind `materialized='table'`. Blue: none.
- Bubbles: hoa: "the bookings page takes so long to load." | an: "it asks the same question every time. i'll save the answer."

#### `3-03-ephemeral.js`
- Reader gets: an ephemeral model is never built in the warehouse; dbt pastes its SQL into the models that use it.
- Caption: "some steps need no table at all. dbt can paste them in."
- Who: an (left).
- Drawn: editor titled `int_booking_payments.sql`, first line `{{ config(materialized='ephemeral') }}`, then `select booking_id, ...`. Arrow to a bigger editor titled "compiled fct_bookings.sql": `with __dbt__cte__int_booking_payments as (` / `  select booking_id,` / `    sum(amount) as total_amount, ...` / `)` / `select ...`. Grey note: "nothing new in the warehouse. good for small steps, hard to look inside." Second grey note at the bottom: "an tries it, then removes the line: a view again."
- Highlight: behind `__dbt__cte__int_booking_payments`. Blue: the arrow from one editor to the other.
- Bubbles: an: "same result, one object less. but i can't query this step alone."

#### `3-04-incremental.js`
- Reader gets: an incremental model builds everything the first time and after that adds only the rows that are newer than what it already has.
- Caption: "rebuilding 100M rows for 10,000 new ones? an adds only what's new."
- Who: tuan (left), an (right).
- Drawn: editor titled `fct_booking_events.sql`: `{{ config(materialized='incremental') }}` / `select booking_id, status, updated_at, ...` / `from {{ ref('stg__bookings') }}` / `{% if is_incremental() %}` / `where updated_at >` / `  (select max(updated_at) from {{ this }})` / `{% endif %}`. Below: a table block "already there: 42 43 44 45 46" and one new row dropping in: `47  paid  2020-01-06`. Grey notes: "first run: all rows", "next runs: only newer rows", "{{ this }} = this table".
- Highlight: behind row 47. Blue: the arrow that drops row 47 in.
- Bubbles: tuan: "so the warehouse doesn't start from zero each night?" | an: "no. it asks: what is newer than my last row?"
- Note for the artist: `updated_at` really holds a date and a time. Draw the date only.

#### `3-05-merge.js`
- Reader gets: with a unique key and the merge strategy, a changed booking updates its row instead of being added as a second row.
- Caption: "mai pays for booking 44. it must change, not appear twice."
- Who: an (right).
- Drawn: top: the change arriving: `44  paid  2020-01-07`. Left result "only insert": two rows `44 pending 2020-01-04` and `44 paid 2020-01-07`, crossed out. Right result "merge": one row `44 paid 2020-01-07`, check mark. Editor under them: `{{ config(` / `    materialized='incremental',` / `    unique_key='booking_id',` / `    incremental_strategy='merge'` / `) }}`.
- Highlight: behind `unique_key='booking_id'`. Blue: the arrow from the change to the merged row.
- Bubbles: an: "same booking_id? update it. new booking_id? add it."
- Note for the artist: `updated_at` really holds a date and a time. Draw the date only.

#### `3-06-snapshot.js`
- Reader gets: a snapshot keeps the old version of a row and the new one, each with the dates when it was true.
- Caption: "merge forgets the past. a snapshot keeps it."
- Who: linh (left), an (right).
- Drawn: terminal line `$ dbt snapshot` with grey note "run every night". Table titled `snapshots.bookings_snapshot`: columns booking_id, status, dbt_valid_from, dbt_valid_to. Rows: `43  paid  2020-01-08  2020-01-09` and `43  completed  2020-01-09  NULL`. Grey notes: "NULL = still true now", "first snapshot: 2020-01-08" and "check_cols=['status']: add a row when status changes".
- Highlight: behind the first row (the old version). Blue: a circle around `NULL`.
- Bubbles: linh: "was khoa's booking completed on the 8th?" | an: "no, still paid then. completed came on the 9th."
- Note for the artist: `dbt_valid_from` really holds a date and a time. Draw the date only.

#### `3-07-macro.js`
- Reader gets: a macro is a piece of SQL with a name; dbt pastes it in wherever it is called, so a rule lives in one place.
- Caption: "an keeps copying the same bit of sql. a macro gives it a name."
- Who: an (left, happy).
- Drawn: editor titled `macros/cents_to_dollars.sql`: `{% macro cents_to_dollars(column_name) %}` / `round( 1.0 * {{ column_name }} / 100, 2 )` / `{% endmacro %}`. Then "you write": `{{ cents_to_dollars('amount') }} as amount`. Arrow. "the warehouse gets": `round( 1.0 * amount / 100, 2 ) as amount`. Side note, grey: "this is jinja. {{ }} prints something, {% %} does something."
- Highlight: behind `{{ cents_to_dollars('amount') }}`. Blue: the arrow.
- Bubbles: an: "if the rounding rule changes, i fix one file."

#### `3-08-state-modified.js`
- Reader gets: dbt can compare the project with a saved earlier version and build only the models that changed and those after them.
- Caption: "an changes one file. why rebuild everything?"
- Who: tuan (left), an (right).
- Drawn: the DAG from this brief in grey, with `stg__payments`, `int_booking_payments` and `fct_bookings` in ink. `stg__payments` marked "changed". Terminal: `$ dbt run --select state:modified+` / `    --state ../state_initial`. Notes: "state:modified = what changed", "+ after = and everything that uses it", "state_initial = a copy of the last target/ folder".
- Highlight: behind `state:modified+`. Blue: a circle around `stg__payments`.
- Bubbles: tuan: "how does dbt know what changed?" | an: "it compares my files with last time. three models, not all of them."

#### `3-09-exposure.js`
- Reader gets: an exposure tells dbt which dashboard uses which models, so you see who is affected before you change something.
- Caption: "hoa's dashboard reads an's tables. now dbt knows that too."
- Who: hoa (left), an (right).
- Drawn: editor titled `_exposures.yml`: `exposures:` / `  - name: bookings_dashboard` / `    type: dashboard` / `    depends_on:` / `      - ref('fct_bookings')` / `      - ref('dim_users')` / `    owner:` / `      name: an`. Beside or below: graph `fct_bookings` and `dim_users` with arrows into a browser window labelled `bookings_dashboard`.
- Highlight: behind `bookings_dashboard` in the graph. Blue: none.
- Bubbles: hoa: "last week a column vanished and my chart broke." | an: "now i look here first, and warn you before i change it."

#### `3-10-packages.js`
- Reader gets: a package is a set of macros other people wrote; you list it in `packages.yml`, run `dbt deps`, and call it.
- Caption: "someone has solved this before. an installs a package."
- Who: an (right, happy).
- Drawn: editor titled `packages.yml`: `packages:` / `  - package: dbt-labs/dbt_utils` / `    version: [">=1.1.0", "<2.0.0"]`. Terminal: `$ dbt deps` / `Installing dbt-labs/dbt_utils`. Editor titled `fct_bookings.sql`: `{{ dbt_utils.generate_surrogate_key(` / `    ['b.booking_id', 'b.user_id']) }} as booking_key`. Result: booking_id 44, booking_key `a9553fdd...`, grey note "one key made from two columns".
- Highlight: behind `dbt_utils.generate_surrogate_key`. Blue: none.
- Bubbles: an: "one line in a file, one command, and i can use their macros."

#### `3-11-what-an-learned.js`
- Reader gets: the five ideas of chapter 3 in one place.
- Caption: "chapter 3" and "what an learned", as on 1-11.
- Who: an, bottom left; tuan, bottom right, `s` 0.5, clear of the signature.
- Drawn: five bullets: "view saves the query, table saves the rows." / "incremental adds only what is new." / "merge updates a row. a snapshot keeps the old one." / "macros and packages: write it once, use it often." / "state:modified+ builds only what changed."
- Highlight: behind the second bullet. Blue: none.
- Bubbles: tuan: "nice. but what happens when your laptop is closed?"

### Chapter 4: into production

#### `4-01-opener.js`
- Reader gets: chapter 4 moves the project from an's laptop to a place where it runs every night for everyone.
- Caption: `cChapter('chapter 4', 'into production', 'an\u2019s project works. now it has to work\nwhen an is asleep.')`
- Who: an, small, bottom left.
- Drawn: a closed laptop (two `rect`s) on the left, an arrow, and on the right a cylinder "prod" with a small moon above it and a clock showing 2:00.
- Highlight: used by `cChapter`. Blue: the arrow.
- Bubbles: none.

#### `4-02-warn-or-error.js`
- Reader gets: a test can be set to warn: the problem is reported but the build goes on, while key checks stay as errors.
- Caption: "bao's team invents a new status. should that stop the whole company?"
- Who: bao (left), an (right).
- Drawn: small table: booking_id 47, status `on_hold`. Editor titled `_models.yml`: `- accepted_values:` / `    arguments:` / `      values: [pending, paid, completed,` / `               cancelled, refunded]` / `    config:` / `      severity: warn` / `      where: "created_at >= '2020-01-01'"`. Terminal: `WARN 1 accepted_values_stg__bookings_status` / `OK created sql table model main.fct_bookings`. Grey note: "unique and not_null on booking_id: still an error".
- Highlight: behind `severity: warn`. Blue: none.
- Bubbles: bao: "we needed \"on hold\". did i break it again?" | an: "no. dbt told me, and carried on. let's talk about it."

#### `4-03-custom-generic-test.js`
- Reader gets: you can write your own named test once and then use it on any column, just like the built-in ones.
- Caption: "an wants the same check on many columns. so an gives it a name."
- Who: an (left).
- Drawn: editor titled `tests/generic/non_negative.sql`: `{% test non_negative(model, column_name) %}` / `select *` / `from {{ model }}` / `where {{ column_name }} < 0` / `{% endtest %}`. Second editor titled `_models.yml`: `- name: total_amount` / `  tests:` / `    - non_negative` / `- name: payment_count` / `  tests:` / `    - non_negative`. Terminal line: `PASS non_negative_int_booking_payments_total_amount`.
- Highlight: behind the first `- non_negative`. Blue: an arrow from the test's name to that line.
- Bubbles: an: "written once, used on two columns. it still looks for bad rows."

#### `4-04-package-tests.js`
- Reader gets: the dbt_expectations package adds ready-made tests, such as a check that every amount is between 0 and 100.
- Caption: "a booking for 4,000 dollars? a range test would notice."
- Who: tuan (left), an (right).
- Drawn: editor titled `_models.yml`: `- name: amount` / `  tests:` / `    - dbt_expectations.` / `        expect_column_values_to_be_between:` / `          arguments:` / `            min_value: 0` / `            max_value: 100` (grey note: "one name, split here to fit the page"). Below, a number line from 0 to 100 with dots at 0, 40, 40, 45, 60, 60, and far to the right, outside, a crossed dot "4000: cents by mistake".
- Highlight: behind the 0 to 100 part of the number line. Blue: a circle around the 4000 dot.
- Bubbles: tuan: "4000? someone forgot to divide by 100." | an: "the package already has this test. i only set the limits."

#### `4-05-dbt-show.js`
- Reader gets: `dbt show` prints a few rows of a model, or of a quick query, right in the terminal.
- Caption: "a quick look, without leaving the terminal"
- Who: linh (left), an (right).
- Drawn: terminal: `$ dbt show --select fct_bookings --limit 3` then a table: booking_id, first_name, status, amount: 42 Lan completed 40, 43 Khoa completed 45, 44 Mai paid 40. Second terminal: `$ dbt show --inline "select status, count(*) as n` / `  from {{ ref('fct_bookings') }}` / `  group by 1 order by n desc"` then: paid 3, completed 2, cancelled 1. A small list in grey: "dbt ls: list what is in the project", "dbt parse: check the files, build nothing".
- Highlight: behind `paid 3`. Blue: none.
- Bubbles: linh: "how many bookings are paid right now?" | an: "three. it took one line."

#### `4-06-target-folder.js`
- Reader gets: the `target/` folder shows what dbt did: the SQL it filled in, the SQL it ran, the project map and the last results.
- Caption: "something looks odd. an opens the folder dbt writes for itself."
- Who: an (right, thinking).
- Drawn: a folder `target/` with four items and grey notes: `compiled/` "your sql, with ref() filled in", `run/` "the full sql that was sent", `manifest.json` "the map of the project", `run_results.json` "what passed, what failed, how long". Below, before and after: `{{ ref('stg__bookings') }}` arrow `"dev"."main"."stg__bookings"`. Bottom line: `$ dbt retry` with grey note "reads run_results.json, runs what failed or was skipped".
- Highlight: behind `"dev"."main"."stg__bookings"`. Blue: the arrow between before and after.
- Bubbles: an: "i never edit this folder. but i read it when i'm stuck."

#### `4-07-pull-request.js`
- Reader gets: a change goes through a pull request, where a separate build tests it and a person reviews it before it reaches production.
- Caption: "nobody changes production alone. not even an."
- Who: an (left), tuan (right).
- Drawn: a path of five boxes, two rows if needed: "branch", "pull request", "dbt build in a test schema (dbt_pr_142)", "tuan reviews", "merge to main", then a cylinder "prod". A check mark on the third box. Grey note under the third box: "a copy only for this change. real tables stay untouched."
- Highlight: behind "dbt build in a test schema". Blue: the last arrow, into prod.
- Bubbles: an: "all tests are green on my copy. can you look?" | tuan: "i read it. one question about the join, then we merge."

#### `4-08-dev-and-prod.js`
- Reader gets: the same project can build into a dev or a prod warehouse; `--target prod` picks the second one.
- Caption: "same models, two places: one to try things, one for everybody"
- Who: tuan (left), an (right).
- Drawn: editor titled `profiles.yml`: `  target: dev` / `  outputs:` / `    dev:` / `      type: duckdb` / `      path: ../database/dev.duckdb` / `    prod:` / `      type: duckdb` / `      path: ../database/prod.duckdb`. Two cylinders: "dev.duckdb" with `dbt build`, "prod.duckdb" with `dbt build --target prod`. Grey note at prod: "raw data must be loaded here too". Grey note between: "a scheduler starts the prod build each night. dbt has no clock of its own."
- Highlight: behind `--target prod`. Blue: the arrow into prod.duckdb.
- Bubbles: an: "if i forget the flag, i only touch dev. that's the default." | tuan: "good. i'll schedule the prod one for 2 am."

#### `4-09-analysis-to-mart.js`
- Reader gets: when people keep asking for the same query, it becomes a real model with a description, an owner and tests.
- Caption: "bao asks for the top guests every week. the query earns its own table."
- Who: bao (left, happy), an (right).
- Drawn: left: a sheet `analyses/top_users_by_revenue.sql` "asked every week". Arrow. Right: `models/marts/mart_user_revenue.sql`, with a grey note "imports, then logic, then final" (leave it out if the page gets crowded). Table: first_name, lifetime_revenue, lifetime_bookings: Khoa 105 2, Lan 100 2, Mai 40 1, Duc 0 1. Small editor: `- name: mart_user_revenue` / `  description: "Lifetime revenue per user."` / `  config:` / `    meta: {owner: an}` / `    tags: [revenue]`. Terminal line: `$ dbt build --select tag:revenue`.
- Highlight: behind the Khoa row. Blue: the arrow from analysis to mart.
- Bubbles: bao: "khoa, 105. i'll send him a thank-you note." | an: "it's a tested table now. you don't need to ask me."

#### `4-10-what-else-exists.js`
- Reader gets: dbt has a wider set of tools around it, and the project an built is the base for all of them.
- Caption: "an looks up. there is more out there, for later."
- Who: an (centre, looking up).
- Drawn: in the middle a box "dbt core + an's project". Around it six rough boxes, each with a short grey line: "dbt Cloud: hosted editor and scheduler", "Fusion: a newer, faster engine", "semantic layer: define a metric once", "SQLFluff: checks sql style", "audit_helper: compare old and new tables", "dbt MCP: lets AI assistants read the project".
- Highlight: behind "dbt core + an's project". Blue: none.
- Bubbles: an: "i don't need all of this today. now i know the names."

#### `4-11-what-an-learned.js`
- Reader gets: the five ideas of chapter 4 in one place.
- Caption: "chapter 4" and "what an learned", as on 1-11.
- Who: an, bottom left, waving.
- Drawn: five bullets: "warn for things to discuss, error for things that must hold." / "name a rule once, test it everywhere." / "target/ shows exactly what dbt ran." / "pull request, test build, review, merge." / "--target prod: same models, real warehouse."
- Highlight: behind the fourth bullet. Blue: none.
- Bubbles: an (thought): "tonight it runs without me."

### Epilogue

#### `5-01-next-morning.js`
- Reader gets: the build now runs at night in the right order, tests included, so everyone starts the day with the right number.
- Caption: "the next morning, nobody runs a script"
- Who: linh (left, happy), tuan (middle, happy), an (right, happy, with a drawn cup).
- Drawn: top: terminal with the title "prod, 2:00": `$ dbt build --target prod` / `Completed successfully`. Beside or under it the full DAG from this brief, small, with a check mark on every model box (not on the three raw tables). This page answers 1-02: draw the four old scripts as one small grey pile labelled "retired".
- Highlight: behind `Completed successfully`. Blue: none.
- Bubbles: linh: "the number is new, and it's right." | an: "and i was asleep when it ran."

#### `5-02-the-end.js`
- Reader gets: the story is over, and the reader can build this same kind of project in the dbt course.
- Caption: "the end" (130px, as in the first comic), then lower: "now build it yourself"
- Who: linh, tuan, an, hoa, bao in a row, `s` about 0.45, all waving, names under the feet.
- Drawn: under the row, 50px: "the learn dbt course: a real project on your laptop, checked step by step." Then, 56px: "ask mark for access to the dbt course." Then in grey, 40px: "in the course the bookings are orders and the guests are customers. everything else is the same." Do not print any web address or repository name.
- Highlight: behind "ask mark for access to the dbt course". Blue: none.
- Bubbles: none.

## Build the PDF

Only after all 48 pages are done and checked:

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/pdf.mjs comics/dbt/images pdfs/dbt-comic.pdf
```

It binds every PNG in `comics/dbt/images/` in file-name order. After adding or removing a page, also
update the `<img>` list in `comics/dbt/index.html`.
