# Comic brief: "learn snowflake, drawn"

A 48-page comic for the course Learn Snowflake (github.com/marks-mentorships/learn_snowflake).
It is one comic in a series. The first one is `comics/analytics-stack/`: same format, same cast, same company.
The format follows a picture-book comic: portrait pages, one panel per page, a big narration line at the top,
stick people talking in speech bubbles, lots of white space, one beat per page. The drawing style is Mark's own
(the `draw-like-me` kit): ink on white, rough.js, Architects Daughter handwriting, a violet highlighter and one blue accent.

You do not need to read the course. Everything a page shows is in this brief, checked against the course.
Do not add numbers, SQL, screen output or product claims that are not here.

## Files

- Page scripts: `comics/snowflake/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/snowflake/src/2-05-time-travel.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
- Each script writes `comics/snowflake/images/<same name>.png`. The PDF binds the PNGs in file-name order.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/snowflake/images/2-05-time-travel.png
// kit: tools/comic-kit.js
// Reader gets: <the "Reader gets" sentence of the page list below>
```

- Work in the worktree, not in the main `learn-data` checkout. Render only your own files, with Node 22 (the default `node` is 18, which Playwright refuses):

```sh
cd learn-data
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/snowflake/src/2-*.js
```

  `tools/node_modules` is already installed in this worktree. If it is missing, run this once:
  `(cd tools && PATH=~/.nvm/versions/node/v22.23.2/bin:$PATH npm ci)`.

  Never run `tools/render.mjs` with no arguments: that re-renders every deck and comic.

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is `comics/analytics-stack/images/0-02-cast.png`).
  Read two or three other pilot pages too. `comics/analytics-stack/src/2-06-why-a-warehouse.js` shows how to draw small tables.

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
`render.mjs`, `comic-kit.js`, this brief, or another chapter's files. If you need a small helper, declare
it inside your page with a name nobody else uses. Browser globals clash too: never declare `top`, `window`, `document` or `location`.

## Page rules

1. 1500x2000. One beat per page. Most pages: a caption at the top (1 to 3 lines, size 60 to 70),
   a scene with one to three people, and one to three speech bubbles.
2. People only via `person()`. Typical scale `s` 0.6 to 0.85, ground line `gy` about 1550 to 1800. On pages with a lot
   of code or data, go down to `s` 0.5 to 0.6 and `gy` about 1850. The figure's hair top is at `gy-790*s`; point bubble tails there.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case (code, table and column names keep their casing). Smallest
   text 38px. Captions 60 to 70px, bubbles 44 to 52px.
6. Real data on screens and papers: draw the rows, numbers and SQL. They must match "Sample data" and the page list below, character for character.
7. One violet `highlight()` per page at most, behind the data that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). The page list names both.
   A chapter opener gets its violet swipe from `cChapter`, so add no other.
8. No logos: write a tool name by hand in a rough box. No text copied from any book or from the Snowflake docs.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is: an opener page (`cChapter`, then a small doodle), 9 story pages, and a last
    page "what an learned" that recaps the chapter's key ideas in 5 short lines.
11. Code: at 38px one line holds about 60 characters across the full page. The code below is already broken into lines that fit.
    Keep those line breaks. `...` marks a part left out on purpose: draw the three dots.

Default layout for a story page: caption from y 150; the screen, table or diagram from about y 300 to 1050;
bubbles from about 1100 to 1300; people below. Change it when a page needs something else.

## Story

This comic continues the series. In the pilot, an joined the homestay booking app as its first data hire, learned what a
warehouse is for, modeled the data and got the company to define a metric once. The warehouse in the pilot had no name.
Now the company picks one: Snowflake. An has to learn it, because an is the one who will run it.

An does not start with the 100M booking rows. The company also runs a small gift shop for its guests, and an old export of
the shop fits in three small files: 100 customers, 99 orders, 113 payments. An learns every feature on that,
where a mistake is cheap, and in the epilogue is ready to move the bookings in. This is the only bridge between the two
datasets. The shop data is never called bookings, and the bookings never get a "shipped" status.

The cast. All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | Who they are in this comic |
| --- | --- | --- |
| an | analyst | The main character. Sets up Snowflake and learns one idea on each page. |
| tuan | engineer | Built the app. Suspicious of new bills and of loose access. Writes Python. |
| linh | founder | Asks what it costs and how the business is doing. Not technical. |
| hoa | marketing lead | From chapter 3: wants customer data, and opens the dashboard. |
| bao | sales lead | From chapter 3: wants order data, and shares it with a partner. |

Use names, not "he" or "she", for an, tuan, hoa and bao: the series only calls linh "she".

The arc:

1. **a warehouse you rent** (course stages 0 to 3). An opens a trial account, learns what costs money, puts limits on it, gives each user only the access they need, and loads the first three files.
2. **data that keeps changing** (stages 4 to 7). The files are in, but real data is messy and moves: JSON events, a wrong delete, new rows every hour. An learns to query it, undo it, copy it and keep it fresh, and ends with dbt.
3. **safe, fast, visible** (stages 8 to 11). Other people want in. An hides what they should not see, finds out why a query is slow, adds Python, and gives hoa a dashboard.
4. **beyond the table** (stages 12 to 17). The account grows: sharing with a partner, open files, AI functions, objects as code, alerts, logs, a forecast, and Python jobs.

Each chapter stands on its own. Each opener names where the last one ended.

## Sample data

### Rules that keep the data true

- The current database is `LEARN_SNOWFLAKE`. Code on the pages uses two-part names (`RAW.RAW_ORDERS`), which work because of that.
- `RAW.RAW_ORDERS` and `RAW.ORDER_EVENTS` are two separate practice files. The same order id has a different status and date in each (order 1 is `returned` in one, `completed` in the other). **Never show both on one page.**
- `AMOUNT` in `RAW_PAYMENTS` is in cents: `1000` is 10.00. Write "cents" next to it.
- There is more than one set of emails in the course. Use only the masking one (page 3-02), which is listed below.
- Pages 3-05, 3-07 and 4-09 use Snowflake's own sample data (`SNOWFLAKE_SAMPLE_DATA`), not the company's. Say "sample data" on the page.
- No real output exists for the forecast, the AI functions and the partition diagram. Draw the shape and do not invent numbers.
- "read along" pages (4-02, 4-04, 4-05, 4-06) show SQL that the course explains but does not run. Write `read along in the course` in grey at 38px on those four pages.

### The shop files

`raw_customers.csv` (100 rows): `id,first_name,last_name`

| id | first_name | last_name |
| --- | --- | --- |
| 1 | Michael | P. |
| 2 | Shawn | M. |
| 3 | Kathleen | P. |

`raw_orders.csv` (99 rows): `id,user_id,order_date,status`

| id | user_id | order_date | status |
| --- | --- | --- | --- |
| 1 | 1 | 2018-01-01 | returned |
| 2 | 3 | 2018-01-02 | completed |
| 3 | 94 | 2018-01-04 | completed |
| 4 | 50 | 2018-01-05 | completed |

`raw_payments.csv` (113 rows): `id,order_id,payment_method,amount`

| id | order_id | payment_method | amount |
| --- | --- | --- | --- |
| 1 | 1 | credit_card | 1000 |
| 2 | 2 | credit_card | 2000 |
| 3 | 3 | coupon | 100 |

Counts that must agree on every page:

- Orders by status: completed 67, placed 13, shipped 13, returned 4, return_pending 2. Total 99.
- Orders by month: 2018-01 29, 2018-02 27, 2018-03 35, 2018-04 8. Total 99.
- 62 customers have at least one order, 38 have none. Total 100.
- Payment totals in cents: credit_card 87100, bank_transfer 41100, gift_card 20500, coupon 18500.
- Order sizes over 113 payments: small 39, medium 71, large 3.

### The event file

`order_events.json`: 117 events for 40 orders, one JSON object per line, loaded into `RAW.ORDER_EVENTS`, which has one `VARIANT` column `v`.
The 40 `placed` events hold 82 items. The latest event per order: completed 17, shipped 12, returned 11. Total 40.

### Names of things

| Thing | Name |
| --- | --- |
| Database, schemas | `LEARN_SNOWFLAKE`; `RAW`, `WORK`, `RAW_DEV`, `DBT_DEV`, `DBT_PROD` |
| Warehouses | `LEARN_WH` (X-Small), `LEARN_WH_LOAD` (Small, for loading), `COMPUTE_WH` (the one a trial starts with) |
| Resource monitor | `LEARN_MONITOR`, 10 credits |
| Roles | `ACCOUNTADMIN`, `SYSADMIN`, `LEARN_ROLE`, `LEARN_READER` (read only), `LEARN_TRANSFORMER` (dbt) |
| Service users | `LEARN_SVC`, `LEARN_DBT` |
| Stage, file format | `RAW.LANDING`, `RAW.CSV_FMT` |

### The pilot's booking data (epilogue and callbacks only)

100M booking rows, about 10,000 new a day. Revenue 1.20M when hoa counts paid only, 1.35M when bao counts paid plus pending.

### Left out on purpose

These are in the course but have no page: workspaces, the Snowsight menu, multi-cluster and adaptive warehouses, query history,
`VALIDATION_MODE`, `INFER_SCHEMA`, Snowpipe, Fail-safe, transient tables, task graphs, type 2 history, incremental models and CI clones,
data metric functions, lineage, search optimization, query acceleration, notebooks, the Marketplace, Horizon Catalog, Cortex Search,
Git workspaces, the `snow` CLI deploys, Performance explorer, the Trust Center, the Model Registry, the Feature Store, Openflow, Postgres and containers. Do not add them to a page.

Never put a link or a repo name on a page other than `github.com/marks-mentorships/learn_snowflake`.

## Page list

48 pages. "Caption" is the narration idea: keep the meaning, small changes to fit are fine. Bubble lines are final.

### Front matter

#### 0-01-cover.js
- **Reader gets:** this is a comic about learning snowflake: one copy of the data in the middle, and separate compute you switch on when you need it.
- **Caption:** title "learn snowflake," on one line and "drawn" on the next, size 112; under it, in grey, "a comic in four chapters".
- **On the page:** an.
- **Drawn:** above the title, three rough boxes in a row labelled `load`, `transform`, `dashboard`, each with a small on/off switch: the first two "on", the third "off" and grey. Below the title, one big cylinder labelled "one copy of the data". Lines join each box to the cylinder and pass either side of the title. An stands at the lower right and points at the cylinder.
- **Violet / blue:** violet behind "drawn". Blue: the arrow from an to the cylinder.
- **Bubbles:** none.

#### 0-02-cast.js
- **Reader gets:** who the five people are, and what the four chapters cover.
- **Caption:** "the homestay app in hanoi needs a real warehouse. an will run it."
- **On the page:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, names and roles under their feet: "linh, founder", "tuan, engineer", "an, analyst", "hoa, marketing", "bao, sales".
- **Drawn:** below them, a contents list of four lines: "1  a warehouse you rent", "2  data that keeps changing", "3  safe, fast, visible", "4  beyond the table".
- **Violet / blue:** violet behind the name "an". No blue.
- **Bubbles:**
  - linh: "what will it cost?"
  - an: "i'll start small and find out."

### Chapter 1: a warehouse you rent

#### 1-01-opener.js
- **Reader gets:** chapter 1 is about an opening a snowflake account, keeping the bill small and loading the first files.
- **Caption:** `cChapter('chapter 1', 'a warehouse you rent', 'the company picked snowflake. an opens a trial account.')`
- **On the page:** an.
- **Drawn:** a door with a hand-written sign "trial: 30 days or $400 of credits". An stands in front of it, one hand up.
- **Violet / blue:** only the violet from `cChapter`. No blue.
- **Bubbles:** none.

#### 1-02-storage-and-compute.js
- **Reader gets:** snowflake keeps one copy of the tables, and separate warehouses read it, so they do not slow each other down.
- **Caption:** "in snowflake, storing data and running queries are two separate things"
- **On the page:** an, tuan.
- **Drawn:** at the bottom of the diagram, one wide cylinder "storage: one copy of the tables". Above it three boxes, each a "warehouse": `LEARN_WH_LOAD` "loading files", `LEARN_WH` "running queries", `COMPUTE_WH` "suspended, 0 credits" in grey with a "z z z". Lines from each box to the cylinder.
- **Violet / blue:** violet behind "0 credits". No blue.
- **Bubbles:**
  - tuan: "so a heavy load won't slow your queries?"
  - an: "right. each warehouse is its own compute."

#### 1-03-three-layers.js
- **Reader gets:** snowflake has three layers: cloud services plans the query, compute runs it, storage holds the data.
- **Caption:** "an follows one query down through three layers"
- **On the page:** an.
- **Drawn:** three stacked wide boxes. Top: "cloud services", sub-line "login, planning, metadata". Middle: "compute (warehouses)", sub-line "runs the query, billed per second while it runs". Bottom: "storage", sub-line "small column files, billed per TB a month". On the left, a paper with `SELECT COUNT(*) ...` and an arrow going down past the layers.
- **Violet / blue:** violet behind "billed per second while it runs". Blue: the query's arrow.
- **Bubbles:**
  - an: "the middle layer is where the money goes."

#### 1-04-connect.js
- **Reader gets:** programs on your laptop find snowflake through one private file, connections.toml, which stays in your home folder.
- **Caption:** "an connects from a laptop. the login lives in one private file."
- **On the page:** an, tuan.
- **Drawn:** an editor frame titled `~/.snowflake/connections.toml`:

```toml
[learn]
account = "myorg-myaccount"
user = "AN"
password = "********"
authenticator = "username_password_mfa"
warehouse = "COMPUTE_WH"
```

  Below it a terminal frame with two commands and no output: `$ chmod 600 ~/.snowflake/connections.toml` and `$ snow connection test -c learn`. A phone next to an with "approve?" on its screen (the MFA push).
- **Violet / blue:** violet behind `[learn]`. No blue.
- **Bubbles:**
  - tuan: "that file never goes into git."
  - an: "never. it stays in my home folder."

#### 1-05-credits.js
- **Reader gets:** each warehouse size doubles the credits per hour, and every start is billed for at least 60 seconds.
- **Caption:** "linh asks the first question: what does it cost?"
- **On the page:** linh, an.
- **Drawn:** a bar chart on a whiteboard, "credits per hour": X-Small 1, Small 2, Medium 4, Large 8 (bar heights in proportion). Under it a small timeline: a short block "query: 10 seconds" inside a longer block "billed: 60 seconds".
- **Violet / blue:** violet behind "billed: 60 seconds". No blue.
- **Bubbles:**
  - linh: "so we buy the biggest one?"
  - an: "no. start at X-Small. bigger only helps big queries."

#### 1-06-guardrails.js
- **Reader gets:** three settings stop a surprise bill: auto-suspend, a statement timeout and a resource monitor.
- **Caption:** "before running anything big, an puts three limits in place"
- **On the page:** an, tuan.
- **Drawn:** an editor frame:

```sql
ALTER WAREHOUSE LEARN_WH_LOAD SET
  AUTO_SUSPEND = 60
  STATEMENT_TIMEOUT_IN_SECONDS = 600
  RESOURCE_MONITOR = LEARN_MONITOR;
```

  Next to or below the lines, short grey notes: "stops after 60 idle seconds", "kills a query after 10 minutes", "a quota of 10 credits". Below, a gauge for `LEARN_MONITOR` with two marks: "80%: tell me" and "100%: suspend".
- **Violet / blue:** violet behind `AUTO_SUSPEND = 60`. Blue: a circle round the 100% mark.
- **Bubbles:**
  - tuan: "what's the default timeout?"
  - an: "two days. one bad query could run all weekend."

#### 1-07-roles.js
- **Reader gets:** access goes to roles, not people, and a reader needs a privilege at every level: database, schema, table and warehouse.
- **Caption:** "nobody gets access directly. a role holds it, and the role needs every step."
- **On the page:** an, tuan.
- **Drawn:** three nested boxes: database `LEARN_SNOWFLAKE` with a tag "USAGE", inside it schema `RAW` with "USAGE", inside it "tables" with "SELECT". Beside them a separate box, warehouse `LEARN_WH`, with "USAGE". A key ring labelled `LEARN_READER` holds four keys, one line to each tag. Below, two lines of code:

```sql
GRANT SELECT ON FUTURE TABLES IN SCHEMA RAW
  TO ROLE LEARN_READER;
```

- **Violet / blue:** violet behind the role name `LEARN_READER` on the key ring. No blue.
- **Bubbles:**
  - tuan: "the schema is still empty."
  - an: "FUTURE TABLES covers each table i create later."

#### 1-08-key-pair.js
- **Reader gets:** a program signs in as its own service user with a key pair: the private key stays on the machine and snowflake holds only the public key.
- **Caption:** "a scheduled job has no phone to approve a login. it gets its own user and a key pair."
- **On the page:** tuan, an.
- **Drawn:** left, a laptop with a file `learn_svc.p8` and the words "private key, never leaves". Right, a box "snowflake" with `user LEARN_SVC`, `TYPE = SERVICE`, "public key". Between them an arrow labelled "a signed token".
- **Violet / blue:** violet behind "never leaves". Blue: the arrow.
- **Bubbles:**
  - tuan: "can i use your login for my script?"
  - an: "no. LEARN_SVC has its own key and can only read."

#### 1-09-put-files.js
- **Reader gets:** files go to a stage first: PUT uploads them from the laptop and compresses them, and they are not a table yet.
- **Caption:** "an starts with an old export of the guests' gift shop: three small files"
- **On the page:** an.
- **Drawn:** left, three papers: `raw_customers.csv`, `raw_orders.csv`, `raw_payments.csv`. The middle one shows its first lines: `id,user_id,order_date,status`, `1,1,2018-01-01,returned`, `2,3,2018-01-02,completed`. Right, a crate labelled `@RAW.LANDING` holding `raw_customers.csv.gz`, `raw_orders.csv.gz`, `raw_payments.csv.gz`. Arrow between, labelled "PUT". Below, a code strip:

```sql
PUT file://data/raw_orders.csv @RAW.LANDING;
```

- **Violet / blue:** violet behind `@RAW.LANDING`. Blue: the PUT arrow.
- **Bubbles:**
  - an: "small files, so my mistakes are cheap. the bookings come later."

#### 1-10-copy-into.js
- **Reader gets:** COPY INTO loads staged files into a table and remembers them, so running it twice does not double the rows.
- **Caption:** "COPY INTO turns the file into rows. an runs it twice, just to see."
- **On the page:** an, tuan.
- **Drawn:** an editor frame:

```sql
COPY INTO RAW.RAW_ORDERS
  FROM @RAW.LANDING/raw_orders.csv
  FILE_FORMAT = (FORMAT_NAME = RAW.CSV_FMT);
```

  Under it two hand-drawn result cards: "first run: 99 rows loaded" and "second run: 0 rows loaded". Between the cards, a small notebook page titled "files already loaded" with one line, `raw_orders.csv.gz`, and a tick.
- **Violet / blue:** violet behind "0 rows loaded". No blue.
- **Bubbles:**
  - tuan: "you ran it twice. now it's 198 rows?"
  - an: "still 99. the table remembers the file for 64 days."

#### 1-11-what-an-learned.js
- **Reader gets:** the chapter's ideas in five lines: storage and compute are separate, compute bills per second, limits first, roles hold access, stage then copy.
- **Caption:** "what an learned"
- **On the page:** an, writing on a big sheet of paper.
- **Drawn:** five lines on the paper: "storage and compute are separate", "you pay for compute per second, 60 at least", "set limits before you run anything", "give access to roles, never more than needed", "files go to a stage, then COPY INTO a table".
- **Violet / blue:** violet behind "storage and compute are separate". No blue.
- **Bubbles:** none.

### Chapter 2: data that keeps changing

#### 2-01-opener.js
- **Reader gets:** chapter 2 is about querying messy data, undoing mistakes and keeping tables fresh.
- **Caption:** `cChapter('chapter 2', 'data that keeps changing', 'the files are loaded. now the data starts to move.')`
- **On the page:** an.
- **Drawn:** a table with four rows whose last two rows slide off the edge, and papers with `{ }` on them raining in from the top right. An reaches for one.
- **Violet / blue:** only the violet from `cChapter`. No blue.
- **Bubbles:** none.

#### 2-02-variant.js
- **Reader gets:** a VARIANT column stores JSON as it arrives, a colon reads a key and a double colon turns the value into a normal type.
- **Caption:** "the shop also sends events, and they are JSON, not a tidy table"
- **On the page:** an, tuan.
- **Drawn:** a paper with one event, broken over lines:

```json
{"order_id": 1, "event": "placed",
 "at": "2018-11-24T04:03:12+00:00",
 "items": [{"sku": "SKU-229", "qty": 2,
            "price": 88.9}]}
```

  An arrow into a one-column table titled `RAW.ORDER_EVENTS`, column `v VARIANT`, "117 rows". Below, three lines, expression on the left and result on the right: `v:event` gives `"placed"` (with the double quotes); `v:event::STRING` gives `placed`; `v:Event` gives `NULL`.
- **Violet / blue:** violet behind `v:event::STRING`. Blue: a circle round `NULL`.
- **Bubbles:**
  - tuan: "why is the last one NULL?"
  - an: "capital E. key names are case-sensitive, and a typo is no error."

#### 2-03-flatten.js
- **Reader gets:** FLATTEN turns a list inside one row into one row per item.
- **Caption:** "order 3 has two items inside one row. an wants one row per item."
- **On the page:** an.
- **Drawn:** top, one row: `order 3 | placed | [ SKU-105, SKU-368 ]`. An arrow labelled `LATERAL FLATTEN` down to a table with the header `ORDER_ID, SKU, QTY, PRICE` and two rows: `3, SKU-105, 1, 46.83` and `3, SKU-368, 3, 73.24`. Beside it the code:

```sql
SELECT e.v:order_id::INTEGER AS ORDER_ID,
       f.value:sku::STRING   AS SKU, ...
FROM RAW.ORDER_EVENTS e,
     LATERAL FLATTEN(input => e.v:items) f;
```

  A grey note: "40 placed events become 82 item rows".
- **Violet / blue:** violet behind the two new rows. Blue: the FLATTEN arrow.
- **Bubbles:**
  - an: "events with an empty list drop out. OUTER => TRUE keeps them."

#### 2-04-qualify.js
- **Reader gets:** QUALIFY filters on a window function, so one short query keeps only the newest event of each order.
- **Caption:** "linh asks: where is each order now? an keeps only its latest event."
- **On the page:** linh, an.
- **Drawn:** a table with the header `ORDER_ID, EVENT, AT, row number` and five rows:

| ORDER_ID | EVENT | AT | row number |
| --- | --- | --- | --- |
| 1 | completed | 2018-12-01 | 1 |
| 1 | shipped | 2018-11-28 | 2 |
| 1 | placed | 2018-11-24 | 3 |
| 7 | shipped | 2018-04-22 | 1 |
| 7 | placed | 2018-04-19 | 2 |

  Rows numbered 2 and 3 are grey and crossed out. Under it:

```sql
QUALIFY ROW_NUMBER() OVER (
  PARTITION BY ORDER_ID ORDER BY AT DESC) = 1
```

- **Violet / blue:** violet behind the word `QUALIFY` in the code. No blue.
- **Bubbles:**
  - linh: "and in total?"
  - an: "40 orders: 17 completed, 12 shipped, 11 returned."

#### 2-05-time-travel.js
- **Reader gets:** snowflake keeps old versions of a table, so a wrong DELETE can be undone by reading the table just before it.
- **Caption:** "an deletes the wrong rows. then an reads the table as it was one step before."
- **On the page:** an, with tuan standing behind.
- **Drawn:** a timeline with two marks: "99 rows", then `DELETE ... WHERE STATUS = 'returned'`, then "95 rows". Under it:

```sql
SET del_qid = LAST_QUERY_ID();

SELECT * FROM WORK.ORDERS_TT
  BEFORE(STATEMENT => $del_qid);
```

  An arrow curves back from the code to "99 rows".
- **Violet / blue:** violet behind the `BEFORE(...)` line. Blue: the arrow curving back.
- **Bubbles:**
  - tuan: "do we need last night's backup?"
  - an: "no. old versions stay for 1 day, or up to 90."
- **Note:** 1 day is the default. Up to 90 needs Enterprise edition and a changed setting. Add the grey note "90 days: Enterprise edition".

#### 2-06-zero-copy-clone.js
- **Reader gets:** a clone is a full copy that shares the same storage until one side changes, so testing on it is quick and safe.
- **Caption:** "an wants a safe place to try things, and clones the whole schema."
- **On the page:** an.
- **Drawn:** two schema boxes, `RAW` and `RAW_DEV`, each with lines down to the same row of small file blocks, "shared files". `RAW_DEV` also has one extra block of its own, "new, only here". Under the boxes: `RAW.RAW_ORDERS 99 rows` and `RAW_DEV.RAW_ORDERS 89 rows`. The code:

```sql
CREATE SCHEMA RAW_DEV CLONE RAW;

DELETE FROM RAW_DEV.RAW_ORDERS WHERE ID <= 10;
```

- **Violet / blue:** violet behind "99 rows". No blue.
- **Bubbles:**
  - an: "i deleted ten orders in the clone. the real table still has 99."

#### 2-07-stream-and-task.js
- **Reader gets:** a stream lists only the rows that changed, and a task runs the SQL that applies them, only when there is something to do.
- **Caption:** "three new orders and one update. an processes only those, not the whole table."
- **On the page:** an, tuan.
- **Drawn:** a table titled `WORK.ORDERS_STREAM` with the header `ID, STATUS, ACTION, ISUPDATE`:

| ID | STATUS | ACTION | ISUPDATE |
| --- | --- | --- | --- |
| 1 | returned | DELETE | TRUE |
| 1 | completed | INSERT | TRUE |
| 1001 | placed | INSERT | FALSE |
| 1002 | placed | INSERT | FALSE |
| 1003 | placed | INSERT | FALSE |

  A brace on the first two rows: "one update = two rows". An arrow to an editor frame:

```sql
CREATE TASK WORK.APPLY_ORDERS
  WAREHOUSE = LEARN_WH
  SCHEDULE = '60 MINUTES'
  WHEN SYSTEM$STREAM_HAS_DATA('WORK.ORDERS_STREAM')
AS MERGE INTO WORK.ORDERS_CURRENT ...
```

  Grey note: "real column names: METADATA$ACTION, METADATA$ISUPDATE". Second grey note: "a new task starts suspended. ALTER TASK ... RESUME starts the schedule."
- **Violet / blue:** violet behind the `WHEN` line. Blue: the arrow from stream to task.
- **Bubbles:**
  - tuan: "and when nothing changed?"
  - an: "the run is skipped. the warehouse stays asleep."

#### 2-08-dynamic-table.js
- **Reader gets:** a dynamic table is a SELECT with a freshness goal, and snowflake does the refreshing.
- **Caption:** "often an only knows what the result should look like. snowflake can do the rest."
- **On the page:** an, linh.
- **Drawn:** an editor frame:

```sql
CREATE DYNAMIC TABLE WORK.CUSTOMER_ORDER_COUNTS
  TARGET_LAG = '1 hour'
  WAREHOUSE = LEARN_WH
AS SELECT USER_ID, COUNT(*) AS ORDER_COUNT
   FROM RAW.RAW_ORDERS GROUP BY USER_ID;
```

  Below, two boxes: `RAW_ORDERS`, "99 rows", arrow, `CUSTOMER_ORDER_COUNTS`, "62 rows", with a small clock on the arrow.
- **Violet / blue:** violet behind `TARGET_LAG = '1 hour'`. Blue: the arrow.
- **Bubbles:**
  - linh: "so it's never more than an hour old?"
  - an: "that's the goal. each refresh wakes the warehouse, so i suspend my tests."

#### 2-09-dbt-builds.js
- **Reader gets:** dbt builds each model as a SELECT in the right order, and signs in as its own user that can read the raw data but not change it.
- **Caption:** "an brings dbt. it gets its own user, and it may only read the raw tables."
- **On the page:** an, tuan.
- **Drawn:** left, a box "dbt on an's laptop" with `user LEARN_DBT` and `role LEARN_TRANSFORMER`. Right, two schema boxes: `RAW` with a sign "read only", and `DBT_DEV` with a sign "owns it". In `DBT_DEV`, two paths: `stg_customers` and `stg_orders` both point to `customer_orders`, "100 rows". Below, a terminal frame: `$ uv run dbt build --project-dir ... --profiles-dir ...`.
- **Violet / blue:** violet behind "read only". No blue.
- **Bubbles:**
  - tuan: "why not run it as admin?"
  - an: "one wrong model could replace anything admin can see."

#### 2-10-dbt-inside-snowflake.js
- **Reader gets:** the dbt project can also live inside snowflake, where a task runs it on a schedule with no laptop involved.
- **Caption:** "an's laptop sleeps at night. so the dbt project moves into snowflake."
- **On the page:** an, tuan.
- **Drawn:** a closed laptop with "z z z". Beside it a big box "snowflake" holding: a clock, a task `DBT_NIGHTLY`, an arrow to `dbt project LEARN_DBT`, an arrow to the schema `DBT_PROD`. The code:

```sql
CREATE TASK WORK.DBT_NIGHTLY
  WAREHOUSE = LEARN_WH
  SCHEDULE = 'USING CRON 0 6 * * * UTC'
AS EXECUTE DBT PROJECT WORK.LEARN_DBT
  ARGS = 'build --target prod';
```

  Grey note: "new tasks start suspended. the schedule begins after RESUME".

- **Violet / blue:** violet behind `EXECUTE DBT PROJECT`. No blue.
- **Bubbles:**
  - tuan: "6:00 UTC is one in the afternoon in hanoi."
  - an: "ah. nightly for someone else, then."

#### 2-11-what-an-learned.js
- **Reader gets:** the chapter's ideas in five lines: JSON fits in a column, QUALIFY keeps the latest, mistakes can be undone, clones are cheap, only changes need work.
- **Caption:** "what an learned"
- **On the page:** an, holding a paper with `{ }` on it.
- **Drawn:** five lines: "JSON fits in one VARIANT column", "QUALIFY keeps the newest row of each order", "time travel undoes a wrong delete", "a clone shares files until something changes", "process what changed, not the whole table".
- **Violet / blue:** violet behind "time travel undoes a wrong delete". No blue.
- **Bubbles:** none.

### Chapter 3: safe, fast, visible

#### 3-01-opener.js
- **Reader gets:** chapter 3 is about letting other people in: what they may see, how fast it is and how they look at it.
- **Caption:** `cChapter('chapter 3', 'safe, fast, visible', 'the tables are fresh. now everyone wants in.')`
- **On the page:** an, hoa, bao.
- **Drawn:** a gate with a sign `DBT_PROD`. Hoa and bao wait on one side, an stands on the other with a key ring. Label all three.
- **Violet / blue:** only the violet from `cChapter`. No blue.
- **Bubbles:** none.

#### 3-02-masking.js
- **Reader gets:** a masking policy shows the real value to one role and stars to another, from the same table and the same query.
- **Caption:** "hoa needs to count customers, but not to read their email addresses."
- **On the page:** an, hoa.
- **Drawn:** the same query on top, `SELECT ID, FIRST_NAME, EMAIL FROM WORK.CUSTOMERS_PII`, and two result tables side by side.
  Left, "as ACCOUNTADMIN": `1 Michael michael.1@example.com`, `2 Shawn shawn.2@example.com`, `3 Kathleen kathleen.3@example.com`.
  Right, "as LEARN_READER": the same ids and names, and `***MASKED***` three times. If they are too wide at 38px, put the tables one above the other.
  Below, the rule: `CASE WHEN CURRENT_ROLE() = 'ACCOUNTADMIN'` / `THEN val ELSE '***MASKED***' END`.
- **Violet / blue:** violet behind the three masked cells. No blue.
- **Bubbles:**
  - hoa: "i can still count them: 100."
  - an: "yes. and there's still only one table."

#### 3-03-row-access.js
- **Reader gets:** a row access policy decides which rows a role gets back, using a small table that says who may see what.
- **Caption:** "bao should see finished orders only. this time an hides rows, not a column."
- **On the page:** an, bao.
- **Drawn:** a tall table `WORK.ORDERS_GOV`, "99 rows inside". It passes through a gate labelled `ORDERS_BY_STATUS`. Two outputs: "ACCOUNTADMIN gets 99", "LEARN_READER gets 67". Beside the gate, a small table `WORK.STATUS_ACCESS`: header `ROLE_NAME, STATUS`, one row `LEARN_READER, completed`.
- **Violet / blue:** violet behind the row `LEARN_READER, completed`. Blue: the arrow to "67".
- **Bubbles:**
  - bao: "and if i need shipped orders too?"
  - an: "i add one row here. the policy doesn't change."

#### 3-04-tags.js
- **Reader gets:** put the masking policy on a tag, and every text column that carries the tag is protected.
- **Caption:** "one table is easy. with hundreds, someone forgets a column. so an masks the tag."
- **On the page:** an, tuan.
- **Drawn:** a paper label with a string, `PII = 'name'`, tied to the column `LAST_NAME` of a small table `CUSTOMERS_PII` with the columns `ID, FIRST_NAME, LAST_NAME, EMAIL`. The label is also joined to a shield `PII_TAG_MASK`. Under the `LAST_NAME` column: `***MASKED***`. On the right, a magnifying glass over `EMAIL` with the note "SYSTEM$CLASSIFY reads samples and says: EMAIL".
- **Violet / blue:** violet behind `PII = 'name'`. No blue.
- **Bubbles:**
  - tuan: "and columns nobody thought about?"
  - an: "SYSTEM$CLASSIFY samples the data and suggests what's personal."

#### 3-05-query-profile.js
- **Reader gets:** the query profile splits a query into steps with row counts, so you can see which step is slow before you change anything.
- **Caption:** "a query is slow. an opens its profile instead of guessing."
- **On the page:** an, tuan.
- **Drawn:** a browser frame titled "query profile (simplified)". A tree, read from the bottom: `TableScan ORDERS`, "1,500,000 rows", and `TableScan CUSTOMER`, "150,000 rows", both go up into `Join`, then `Aggregate`, then `Sort`, then `Result`. Beside it, a hand-written list "look for": "a join that puts out far more rows than it reads", "spilling to disk", "a scan that reads every partition". Grey note: "snowflake's sample data".
- **Violet / blue:** violet behind the word `Join`. No blue.
- **Bubbles:**
  - tuan: "just use a bigger warehouse."
  - an: "that helps with spilling. it won't fix a bad join."

#### 3-06-caches.js
- **Reader gets:** the same query can be answered from a saved result, or run faster because the warehouse still holds the data.
- **Caption:** "an runs the same query again, and it comes back at once. where did the answer come from?"
- **On the page:** an.
- **Drawn:** a path with three stops, top to bottom. "1  result cache": "same text, same data: kept 24 hours, warehouse not used". "2  warehouse cache": "files already on its disk, gone when it suspends". "3  storage": "read from the start". A query paper `SELECT ...` enters at the top, and an arrow leaves at stop 1 with "0 bytes scanned".
- **Violet / blue:** violet behind "warehouse not used". Blue: the arrow leaving at stop 1.
- **Bubbles:**
  - an: "when i time a query, i switch the result cache off first."
- **Extra text:** under the path: `ALTER SESSION SET USE_CACHED_RESULT = FALSE;`

#### 3-07-pruning.js
- **Reader gets:** snowflake has no indexes on normal tables; it skips files whose min and max cannot match, which works when similar values sit together.
- **Caption:** "tuan asks for an index. a normal snowflake table has none. it skips files instead."
- **On the page:** tuan, an.
- **Drawn:** the filter on top: `WHERE O_ORDERDATE BETWEEN '1995-01-01' AND '1995-01-31'`, on two lines. Then two rows of five file blocks each. Row "in date order": the blocks are labelled `1994-11`, `1994-12`, `1995-01`, `1995-02`, `1995-03`; only `1995-01` is inked, the others are grey and crossed out, "1 of 5 read". Row "mixed up": all five blocks are labelled `1992 to 1998` and all are inked, "5 of 5 read". Grey note: "a drawing, not real file counts".
- **Violet / blue:** violet behind the block `1995-01`. No blue.
- **Bubbles:**
  - tuan: "can we keep a table in order?"
  - an: "with a clustering key. it costs credits, so only for very large tables."

#### 3-08-python-udf.js
- **Reader gets:** a python function can live in snowflake and be called from SQL like a built-in one, once per row, next to the data.
- **Caption:** "tuan likes python. now a python function runs inside the warehouse."
- **On the page:** tuan, an.
- **Drawn:** an editor frame titled `WORK.ORDER_SIZE`:

```python
def size(amount):
    if amount is None:
        return None
    if amount < 1000:
        return 'small'
    if amount < 3000:
        return 'medium'
    return 'large'
```

  Below it, `SELECT WORK.ORDER_SIZE(AMOUNT) FROM RAW.RAW_PAYMENTS;` and three bars: small 39, medium 71, large 3. Note "amounts are in cents".
- **Violet / blue:** violet behind `amount < 3000`. Blue: a circle round the 3.
- **Bubbles:**
  - tuan: "only three large ones?"
  - an: "all exactly 3000. with <= 3000 there would be none."

#### 3-09-snowpark.js
- **Reader gets:** with snowpark you write python steps, nothing runs until the last one, and then it goes to the warehouse as SQL.
- **Caption:** "for whole tables an uses snowpark. it waits until someone asks for a result."
- **On the page:** an, tuan.
- **Drawn:** an editor frame:

```python
payments = session.table("RAW.RAW_PAYMENTS")
totals = (payments.group_by("PAYMENT_METHOD")
          .agg(sum_("AMOUNT").alias("TOTAL")))
totals.write.save_as_table("WORK.PAYMENT_TOTALS",
                           mode="overwrite")
```

  Next to the first three lines a brace: "nothing runs yet". Next to the last two: "now it runs". Below, a table `PAYMENT_TOTALS`: `credit_card 87100`, `bank_transfer 41100`, `gift_card 20500`, `coupon 18500`, with the note "cents".
- **Violet / blue:** violet behind `save_as_table`. No blue.
- **Bubbles:**
  - tuan: "so the rows come to your laptop?"
  - an: "no. python sends SQL. the rows stay in snowflake."

#### 3-10-dashboard-or-app.js
- **Reader gets:** a dashboard reads data with the viewer's role, while a streamlit app reads with its owner's role, so choose with care.
- **Caption:** "hoa wants to see the numbers. an can build a dashboard or an app. they check access differently."
- **On the page:** hoa, an.
- **Drawn:** two browser frames side by side.
  Left, `orders.dash`: a big number "99 orders" and a line with four points: Jan 29, Feb 27, Mar 35, Apr 8. Under it: "runs as the viewer".
  Right, `ORDERS_APP (streamlit)`: "99 orders" and five horizontal bars, status names on the left and counts at the bar ends: completed 67, placed 13, shipped 13, returned 4, return_pending 2. Under it: "runs as the owner".
  Grey note under both: "both read DBT_PROD.ORDERS".
- **Violet / blue:** violet behind "runs as the owner". No blue.
- **Bubbles:**
  - hoa: "which one do i get?"
  - an: "the dashboard. it shows only what your own role may read."

#### 3-11-what-an-learned.js
- **Reader gets:** the chapter's ideas in five lines: mask columns, filter rows, read the profile, let files be skipped, know whose role runs.
- **Caption:** "what an learned"
- **On the page:** an and hoa, looking at the paper.
- **Drawn:** five lines: "a policy hides columns or rows, by role", "a tag protects every column that carries it", "read the profile before you buy a bigger size", "data in order means fewer files to read", "always ask: whose role runs this?".
- **Violet / blue:** violet behind "whose role runs this?". No blue.
- **Bubbles:** none.

### Chapter 4: beyond the table

#### 4-01-opener.js
- **Reader gets:** chapter 4 is about what else an account can do: share, use open files, ask in words, watch itself and forecast.
- **Caption:** `cChapter('chapter 4', 'beyond the table', 'hoa has a dashboard. the account keeps growing.')`
- **On the page:** an.
- **Drawn:** a big box "snowflake" with six small drawers, labelled "sharing", "open files", "ai", "as code", "alerts", "python". One is half open and an looks in.
- **Violet / blue:** only the violet from `cChapter`. No blue.
- **Bubbles:** none.

#### 4-02-sharing.js
- **Reader gets:** a share lets another snowflake account query your live data without a copy, and a secure view controls which columns it sees.
- **Caption:** "bao's delivery partner needs the orders. bao is about to email a file."
- **On the page:** bao, an.
- **Drawn:** left, a box "our account" with a secure view `ORDERS_PUBLIC`: `ID, ORDER_DATE, STATUS`, and `USER_ID` crossed out beside it. Middle, an open window labelled `ORDERS_SHARE`. Right, a box "partner's account" with its own small warehouse, and an arrow that reads through the window. Notes: "no copy", "they pay for their own queries", "same region only". Add the grey read-along note.
- **Violet / blue:** violet behind "no copy". Blue: the reading arrow.
- **Bubbles:**
  - bao: "i'll just email them the csv."
  - an: "a file is old tomorrow. a share always shows today's rows."

#### 4-03-iceberg.js
- **Reader gets:** an iceberg table keeps its rows in open parquet files, so other engines can read the same table without an export.
- **Caption:** "tuan worries about being locked in. an makes one table in an open format."
- **On the page:** tuan, an.
- **Drawn:** in the middle, a stack of files: "parquet files (the rows)" and "metadata files (the schema and versions)", titled `WORK.ORDERS_ICEBERG`, "99 rows". Around it, four rough boxes with lines to the files: "Snowflake", "Spark", "Trino", "DuckDB". Below:

```sql
CREATE ICEBERG TABLE WORK.ORDERS_ICEBERG (...)
  CATALOG = 'SNOWFLAKE'
  EXTERNAL_VOLUME = 'SNOWFLAKE_MANAGED';
```

- **Violet / blue:** violet behind "parquet files (the rows)". No blue.
- **Bubbles:**
  - tuan: "so spark could read it too?"
  - an: "the same files. no export."

#### 4-04-ai-functions.js
- **Reader gets:** an AI function reads text inside a SELECT, runs once per row and costs tokens, so use it only where a rule cannot do the job.
- **Caption:** "a customer writes a message. no CASE statement can read that."
- **On the page:** an, linh.
- **Drawn:** a letter: "Hi, order 42 arrived two days late and the box was damaged. Shawn", with "order 42" and "two days late" underlined. An arrow to an editor frame:

```sql
SELECT AI_EXTRACT(
  text => '...',
  responseFormat => {
    'order_id': 'What is the order number?',
    'problem':  'What went wrong with the order?'}
);
```

  An arrow out to a card with two empty labelled lines: `order_id` and `problem`. Do not write answers on it. Grey notes: the read-along note, and "on a trial, AI features need a card on file".
- **Violet / blue:** violet behind `AI_EXTRACT`. No blue.
- **Bubbles:**
  - linh: "run it on everything!"
  - an: "every row costs tokens. first i try it with LIMIT 5."

#### 4-05-semantic-view.js
- **Reader gets:** a semantic view writes down what the columns and metrics mean, so a question in plain words becomes one agreed SQL query.
- **Caption:** "hoa and bao once had two numbers for one word. this time the meaning is stored in snowflake."
- **On the page:** hoa, bao, an.
- **Drawn:** an index card titled `WORK.ORDERS_SV`: "metric  order_count = COUNT(order_id)", "dimension  order_status (also called state, stage)", "dimension  order_date". Above it, a question on a strip: "how many orders were completed in 2018?". The arrow runs from the question, through a box "cortex analyst" that reads the card, to a paper marked "SQL", then to a small warehouse and "67". Add the grey read-along note.
- **Violet / blue:** violet behind `order_count = COUNT(order_id)`. Blue: the arrow to "67".
- **Bubbles:**
  - bao: "so hoa and i get the same answer?"
  - an: "yes. order_count is defined once, right here."

#### 4-06-as-code.js
- **Reader gets:** with a DCM project you write what should exist, look at a plan of the changes, and only then deploy.
- **Caption:** "an has clicked and typed for weeks. could all of it be built again?"
- **On the page:** tuan, an.
- **Drawn:** an editor frame:

```sql
DEFINE WAREHOUSE LEARN_WH_DEMO WITH
  warehouse_size = 'X-SMALL'
  auto_suspend = 60;
```

  Under it two steps joined by an arrow. "1  plan": `snow dcm plan --target dev`, note "lists CREATE, ALTER, DROP. changes nothing". "2  deploy": `snow dcm deploy --target dev`, note "makes the changes". Add the grey read-along note.
- **Violet / blue:** violet behind "changes nothing". No blue.
- **Bubbles:**
  - tuan: "like a code review, but for the warehouse."
  - an: "yes. i see a surprise DROP before it happens."

#### 4-07-alerts.js
- **Reader gets:** an alert checks a condition on a schedule and acts only when the condition returns a row.
- **Caption:** "an can't watch the tables all day. an alert does the checking."
- **On the page:** an, linh.
- **Drawn:** an editor frame:

```sql
CREATE ALERT WORK.ORDERS_ALERT
  WAREHOUSE = LEARN_WH
  SCHEDULE = '60 MINUTE'
  IF (EXISTS (SELECT 1 FROM RAW.RAW_ORDERS
              HAVING COUNT(*) > 50))
  THEN INSERT INTO WORK.ALERT_LOG ...
```

  Beside or below it, a bell with "99 > 50" and an arrow to a small notebook `ALERT_LOG` with one new line, "99".
- **Violet / blue:** violet behind the condition `COUNT(*) > 50`. Blue: the arrow to the notebook.
- **Bubbles:**
  - linh: "does it run right now?"
  - an: "not yet. new alerts are suspended. EXECUTE ALERT tries it once."

#### 4-08-event-table.js
- **Reader gets:** python code in snowflake can write log lines to an event table you read with SQL, but only after you switch logging on.
- **Caption:** "tuan's function misbehaves, and it says nothing. it needs a voice."
- **On the page:** tuan, an.
- **Drawn:** left, an editor frame with one line from the function: `logger.info(f"sizing amount {amount}")`. An arrow to a table titled `SNOWFLAKE.TELEMETRY.EVENTS` with the header `RECORD_TYPE, SEVERITY, VALUE` and one row: `LOG, INFO, sizing amount 1000`. Below, the switch:

```sql
ALTER FUNCTION WORK.LOG_ORDER_SIZE(NUMBER)
  SET LOG_LEVEL = INFO;
```

- **Violet / blue:** violet behind `LOG_LEVEL = INFO`. Blue: the arrow to the table.
- **Bubbles:**
  - tuan: "the table is empty!"
  - an: "logging is off by default. turn it on, then wait a few seconds."
- **Note:** the severity is inside the `RECORD` column in the real table. The drawing simplifies it, so add the grey note "simplified".

#### 4-09-forecast.js
- **Reader gets:** snowflake can train a forecast from SQL on a date column and a number column, and it answers with a range, not one sure value.
- **Caption:** "linh asks what comes next. an trains a model without leaving SQL."
- **On the page:** linh, an.
- **Drawn:** a chart: a wobbly ink line, "daily order totals (sample data)", from 1992 to 1998. At its right end a dashed line, "next 14 days", inside a hatched band, "lower and upper bound". No numbers on the y axis. Below:

```sql
CREATE SNOWFLAKE.ML.FORECAST WORK.ORDERS_FORECAST(
  INPUT_DATA => TABLE(WORK.DAILY_ORDER_TOTALS),
  TIMESTAMP_COLNAME => 'TS',
  TARGET_COLNAME => 'TOTAL');
```

- **Violet / blue:** violet behind the band. Blue: a small arrow to the dashed line.
- **Bubbles:**
  - linh: "so that's what will happen?"
  - an: "it's a guess with a range. and this is only sample data."

#### 4-10-python-jobs.js
- **Reader gets:** whole python programs run on snowflake too: a code bundle packs the files, and one SQL statement runs them on a warehouse.
- **Caption:** "tuan has a small python program. an packs it into a code bundle."
- **On the page:** tuan, an.
- **Drawn:** a parcel labelled `ORDER_REPORT` with two files sticking out: `code_bundle.yml`, "how to run it", and `main.py`, "the work". An arrow to a box "warehouse `LEARN_WH`". Below, an editor frame and its result:

```sql
EXECUTE CODE BUNDLE WORK.ORDER_REPORT
  ENTRYPOINT = 'main.py:run';
```

  Result table: header `RETURN_VALUE`, one row `99 orders`. Grey note: "pyspark jobs can use a warehouse too, with snowpark connect".
- **Violet / blue:** violet behind `99 orders`. Blue: the arrow to the warehouse.
- **Bubbles:**
  - tuan: "no server to look after?"
  - an: "none. it runs next to the data and then stops."

#### 4-11-what-an-learned.js
- **Reader gets:** the chapter's ideas in five lines: share without copying, open files, AI costs per row, plan before deploy, let the account watch itself.
- **Caption:** "what an learned"
- **On the page:** an, sitting relaxed or resting next to the paper.
- **Drawn:** five lines: "share live data, don't send copies", "open files keep other tools welcome", "ai functions cost tokens on every row", "plan first, then deploy", "alerts and logs watch when i can't".
- **Violet / blue:** violet behind "plan first, then deploy". No blue.
- **Bubbles:** none.

### Epilogue

#### 5-01-the-bookings-move-in.js
- **Reader gets:** the whole path in one picture: files or app data go to a stage, into raw tables, through dbt and out to a dashboard, with roles and limits around it.
- **Caption:** "the shop was practice. now the bookings move in: 100M rows, and about 10,000 more a day."
- **On the page:** linh, tuan, an, `s` about 0.5.
- **Drawn:** one wide path, left to right (use two rows if it needs the space): "app db", "stage", "`RAW`", "dbt", "marts", "dashboard". A fence drawn round it from `stage` to `dashboard`, with three signs on it: "roles", "policies", "10-credit limit" crossed out and replaced by "a bigger limit, on purpose". On the dashboard one tile: "revenue 1.20M, paid only".
- **Violet / blue:** violet behind "1.20M, paid only". Blue: the arrow into `stage`.
- **Bubbles:**
  - linh: "how are we doing?"
  - an: "look: 1.20M, paid only. defined once."
  - tuan: "and my app db is fast."

#### 5-02-the-end.js
- **Reader gets:** the story is over, and the reader can do every step in the free course on their own trial account.
- **Caption:** "the end" at size 130 near the top. Then, lower down: "now do it yourself, on your own trial account".
- **On the page:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, waving, with names under their feet.
- **Drawn:** a paper sign: `github.com/marks-mentorships/learn_snowflake`. Under it, a terminal frame: `$ uv sync` and `$ uv run snowflake-learn`. Grey line at the bottom, size 38, two lines at most: "you need basic SQL and a terminal. choose Enterprise and AWS when you sign up."
- **Violet / blue:** violet behind the course address. No blue.
- **Bubbles:** none.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble or a frame, bubbles overlapping faces or each other,
a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent data.
Compare every number and every line of code with this brief. Re-render until clean (usually two passes).

## Build the PDF

The assembling agent runs this once all 48 pages are checked, not the page artists:

```sh
cd learn-data
~/.nvm/versions/node/v22.23.2/bin/node tools/pdf.mjs comics/snowflake/images pdfs/snowflake-comic.pdf
```

It binds every PNG in `comics/snowflake/images/` in file-name order. After adding or removing a page, also update the `<img>` list in `comics/snowflake/index.html`.
