# Comic brief: "the capstone, drawn"

A 48-page comic for the course "Capstone": one small analytics stack, built from an app's booking API
to a dashboard. It is one comic in a series. The first one, "the analytics stack, drawn", lives in
`comics/analytics-stack/`. This one keeps its format, its cast and its company.

The format is a picture-book comic: portrait pages, one panel per page, a big narration line at the
top, stick people talking in speech bubbles, lots of white space, one beat per page. The drawing
style is Mark's own (the `draw-like-me` kit): ink on white, rough.js, Architects Daughter
handwriting, a violet highlighter and one blue accent.

You do not need to read the course. Everything a page shows is in this file. The commands, code and
numbers come from the course, and the pipeline was run to check them. Copy them exactly, do not
improvise.

## Files

- Page scripts: `comics/capstone/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/capstone/src/2-04-money-is-decimal.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
  Use exactly the file names in the page list.
- Each script writes `comics/capstone/images/<same name>.png`. The PDF binds the PNGs in file-name
  order, so `images/` must hold only pages.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/capstone/images/2-04-money-is-decimal.png
// kit: tools/comic-kit.js
// Reader gets: <the sentence from the page list>
```

- Render only your own files, from the root of your learn-data worktree, with Node 22 (the default
  `node` is 18, which Playwright refuses):

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/capstone/src/2-*.js
```

  If `tools/node_modules` is missing, one person runs `npm ci` in `tools/` once, with Node 22, before
  anybody renders. Change nothing else in `tools/`.
  Never run `tools/render.mjs` with no arguments: that re-renders every deck slide and every comic.

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is
  `comics/analytics-stack/images/0-02-cast.png`). Read it, never edit it.

## Helpers

From `tools/render.mjs` (see `tools/README.md`): `rect ell line curve arrow highlight text
signature person lines cyl frame`, colours `INK GREY BLUE VIOLET`, canvas size `W H`.

- `frame(x,y,w,h,'terminal',title)` draws a terminal window and returns the y where its content starts.
  `'editor'` draws a file, `'browser'` a web page.
- `lines(arr,x,y,size,lh)` prints several lines of code or output.
- `cyl(x,y,w,h)` draws a storage cylinder: use it for the warehouse.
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
   The figure's hair top is at `gy-790*s`; point bubble tails there. On pages with a big window or
   table, `s` 0.5 to 0.55 and `gy` about 1880 is fine.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case. Code, commands, file names, city names in data, error messages
   and anything a program prints keep their real casing. Smallest text 38px. Captions 60 to 70px,
   bubbles 44 to 52px, code and terminal text 38 to 46px.
6. Real data on screens and papers. The commands, names, rows and numbers must match this brief.
7. One violet `highlight()` per page at most, behind the thing that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). Chapter
   openers already use the violet swipe inside `cChapter`, so add no other there.
8. No logos: write a tool name by hand in a rough box.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is exactly 11 pages: an opener page (`cChapter`, then a small doodle), 9 story pages,
    and a last page "what an learned" that recaps the chapter in 5 short lines.

Extra rules for this comic, because most pages show code, tables or a terminal:

11. The prompt is a plain `$ ` in front of what the person types. Lines without `$` are printed by
    the program.
12. The handwriting font is not monospaced. For every table, place each column with its own `text()`
    call at a fixed x, and draw a rough line under the header. Right-align money. Do not line columns
    up with spaces, and do not copy box-drawing characters. In code, indent by moving x, about 40px
    for each four spaces.
13. At 38px a line of 68 characters is about 1100px wide. Break long lines only where this brief
    breaks them. A line of code or output that starts with `...` means "left out": draw the dots. The
    `Done. PASS=18 ...` line is already shortened here; end it where this brief ends it.
14. Draw ticks and crosses with `curve`/`line`, not with special characters.
15. In JS strings, escape inner quotes. Then compare the PNG with this brief character by character:
    one wrong quote makes a command or a query false.
16. Code uses straight quotes (`'` and `"`). Bubbles and captions may use `\u2019`.
17. `an`, `tuan` and the others are lowercase in captions and bubbles. Never write "he" or "she" for
    an, tuan, hoa or bao: use the name or "they". linh is "she".
18. Do not name or draw any company, tool or repo that is not in this brief.
19. When a number depends on how many days are loaded, print the small grey note this brief gives
    ("first week loaded", "whole quarter loaded"). See "Numbers that change".

## Story

**When.** After the first comic, and after an has met the tools one at a time in the others. The first
quarter of 2020 has just ended. linh asks for the quarter's revenue and gets two answers again: hoa
says 1.20M, bao says 1.35M. an has settled this argument on a whiteboard before. This time linh wants
more than a rule: she wants to see where the number comes from. Every tool an knows does one piece of
the work, and an has never joined the pieces alone.

So an builds the whole thing small, on one laptop, from the app's booking API to a page that hoa and
bao can open. tuan gives an a folder called `stack` with three files and a small copy of the booking
API. The real app and its database are never touched.

A reader who has not seen another comic must be able to follow every page.

**The cast.** All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | In this comic |
| --- | --- | --- |
| an | analyst | The main character. Builds the stack, one idea per page. On almost every page. |
| tuan | engineer | Built the app. Gives an the files and the API. Warns about the quiet mistakes. |
| linh | founder | Asks the question, and asks "how do you know?". Not technical. |
| hoa | marketing lead | Counts paid bookings as revenue: 1.20M. Reads the daily numbers. |
| bao | sales lead | Counts paid and pending bookings: 1.35M. The sales team types the city sheet by hand. |

**One thread.** Most mistakes in this comic give no error: the program ends well and the number is
wrong. Each page shows one such mistake, or the thing that stops it. The other thread is booking 44:
user 5 books listing 2 on 4 January 2020 and pays on 5 January.

**The arc.** Each chapter stands alone, and each picks up where the last one ended.

1. *get the data in* (course stages 0 to 2). Two answers to one question. an copies three files and
   the bookings into one database file, so that a load can fail, or run twice, without harm. Ends
   with the first week of bookings, one row each.
2. *tables you can trust* (stages 3 and 4). The raw rows are mostly text, with typing mistakes. an cleans
   them with dbt and arranges them in a star: one table of bookings, with tables around it. Ends with
   a join that would have invented money.
3. *one number, every day* (stages 5 and 6). an writes the revenue rule once, tests it, and runs the
   steps so that one failure stops the rest. Ends with the whole quarter loaded, and hoa and bao see
   both of their old numbers and the agreed one side by side.
4. *show it and ship it* (stages 7 to 9). The run gets a schedule, the number gets a page that says
   what it means and how old it is, and the project becomes a repo that works for a stranger.

Epilogue: linh asks the same question again, and hoa and bao give the same answer.

## Facts to keep

- Versions the course uses: Python 3.12, duckdb 2.0.1, requests 2.34.2, dbt-core 1.12.8,
  dbt-duckdb 1.12.0, apache-airflow 3.4.1, streamlit 1.69.0, pytest 9.2.0, ruff 0.17.8. Do not print
  versions on a page, except where the page list shows them.
- `uv run` starts a command with the project's own Python and packages.
- The warehouse is one DuckDB file: `stack/warehouse/homestay.duckdb`. There is no server. One
  program can write to it at a time, or many can read it.
- Schemas: `raw` (as it arrived), `analytics` (built by dbt), `ops` (notes about the runs).
- The API is a small program on an's laptop, at `http://127.0.0.1:8765`. It is a stand-in for the
  app's API.
- Revenue is the `amount` of bookings with the status `paid`, counted on the day of `paid_at`. Money
  is in US dollars.
- The backfill loaded the quarter (page 3-10). Airflow did not. Do not say or draw that Airflow
  loaded these 91 days or is loading new ones now. The data ends on 2020-03-31.
- `retries: 2` means 3 tries.
- A red cross on a pull request does not block the merge by itself.
- The dates in the data are from 2020. Do not print today's date anywhere.
- In other comics the bookings have different neighbours of row 44, other row counts and other
  tables. Do not copy data from them. Only booking 44, `Hanio`, `12,5`, 1.20M and 1.35M are shared.

## Sample data

### Block A: the folder `stack`

```
stack
  source         three CSV files
  source_api     the booking API
  pipeline       python: load, run a day
  transform      dbt: SQL models and tests
  dags           the airflow schedule
  dashboard      the streamlit page
  tests          tests of the code
  warehouse      homestay.duckdb
```

### Block B: the three files

`listings.csv` (120 rows), separated by commas:

```
listing_id,listing_name,city,nightly_price,listed_on
1,Lake Studio 1,Da Nang,104.00,2019-11-03
2,Rooftop Studio 2,Hanoi,112.00,2019-11-03
3,Old Quarter Loft 3,Da Nang,82.00,2019-11-13
```

`users.csv` (1500 rows):

```
user_id,username,country,signed_up_on
5,guest_0005,VN,2019-11-15
```

`city_sheet.csv` (6 rows, typed by hand, separated by semicolons):

```
city;region;commission_pct
Hanoi;North;12.5
Hanio;North;12,5
Hanoi;North;12.5
Da Nang;Central;10
Hoi An;Central;9,5
 Saigon;South;11
```

There is a space before `Saigon`.

### Block C: booking 44 from the API

On 4 January:

```json
{
  "booking_id": 44,
  "user_id": 5,
  "listing_id": 2,
  "check_in": "2020-03-04",
  "nights": 2,
  "amount": "244.26",
  "status": "pending",
  "created_at": "2020-01-04T10:03:49Z",
  "paid_at": null,
  "updated_at": "2020-01-04T10:03:49Z"
}
```

On 5 January only three fields differ: `"status": "paid"`, `"paid_at": "2020-01-05T10:03:49Z"`,
`"updated_at": "2020-01-05T10:03:49Z"`.

### Block D: bookings changed per day (what the API sends)

| day | 1 Jan | 2 Jan | 3 Jan | 4 Jan | 5 Jan | 6 Jan | 7 Jan | 8 Jan | 31 Mar |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| bookings changed | 14 | 16 | 18 | 17 | 23 | 23 | 26 | 26 | 183 |

After the first week `raw.bookings` has 105 rows. 4 January: 17 rows on 2 pages (10 and 7). The
bookings 44, 48 and 56 are in both 4 and 5 January, so 17 + 23 = 40 rows are 37 bookings.

### Block E: three bookings after the first week (and after the whole quarter)

| booking_id | status | amount | revenue | paid_date |
| --- | --- | --- | --- | --- |
| 31 | refunded | 48.00 | 0.00 | 2020-01-05 |
| 44 | paid | 244.26 | 244.26 | 2020-01-05 |
| 46 | pending | 147.14 | 0.00 | (empty) |

### Block F: the tables dbt builds

| Table | One row is | Rows |
| --- | --- | --- |
| `fct_bookings` | one booking | 105 (first week), 6,059 (quarter) |
| `dim_listings` | one listing | 120 |
| `dim_users` | one user | 1,500 |
| `dim_dates` | one day, 1 January to 31 March 2020 | 91 |
| `mart_daily_revenue` | one day in one city | 364 (91 days x 4 cities) |

Order: `raw.*` then `stg_listings`, `stg_users`, `stg_cities`, `stg_bookings`, then the tables above.
Listings per city: Hanoi 46, Saigon 34, Da Nang 25, Hoi An 15.

### Block G: the quarter

| | amount | bookings |
| --- | --- | --- |
| paid | 1,200,000.00 | 4,779 |
| pending | 150,000.00 | 608 |
| cancelled | 87,168.00 | 395 |
| refunded | 62,460.00 | 277 |
| all | | 6,059 |

| city | revenue | paid bookings |
| --- | --- | --- |
| Da Nang | 230,356.22 | 952 |
| Hanoi | 461,677.32 | 1,861 |
| Hoi An | 157,711.86 | 579 |
| Saigon | 350,254.60 | 1,387 |

By month: January 170,307.84, February 387,342.24, March 642,349.92.

The daily line (for the chart): about 2,000 a day in early January, up and down but rising, with the
highest day on 30 March at 26,221.00 and 24,244.00 on 31 March.

### Numbers that change

A refund can lower an old day, so the same day has different values as more days are loaded. This is
correct. Use only the value the page list gives, with its note.

| Number | Loaded through | Value |
| --- | --- | --- |
| Hanoi on 5 January | 5 January | 550.52, 4 paid bookings |
| Hanoi on 5 January | 6 January, and the first week | 502.52, 3 paid bookings |
| all cities, 7 January | first week | 3,809.38 |
| all cities, 8 January | bookings of the 8th missing | 0.00 |
| all cities, 8 January | 8 January | 2,839.12, 13 paid bookings |
| paid / paid + pending | first week | 18,756.02 / 23,190.36 |
| paid / paid + pending | whole quarter | 1,200,000.00 / 1,350,000.00 |

## Page list

48 pages: 2 front, 4 x 11 chapter pages, 2 epilogue. "Accent" says where the one violet swipe and
the optional blue mark go.

### Front matter

#### `0-01-cover.js`

- **Reader gets:** this comic follows one booking from the app to a page the whole company reads.
- **Caption:** no `cCaption`. Title by hand, about 120px: "the capstone," and "drawn". Under it in grey, 50px: "one stack, from end to end. a comic in four chapters".
- **People:** an (label "an"), pose `point` at the page on the right, mood happy.
- **Draw:** in the middle of the page a chain from left to right: a small box `booking 44`, an arrow, a cylinder `homestay.duckdb`, an arrow, a browser window with `Revenue` and `$1,200,000`. Under the chain, loose tool parts in grey: a gear, a clock, a ruler.
- **Accent:** violet behind `$1,200,000`. No blue.
- **Bubbles:** none.

#### `0-02-cast.js`

- **Reader gets:** who is in the story, and what the four chapters build.
- **Caption:** "the same homestay booking company in hanoi. this time an builds the whole thing."
- **People:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, x at 170, 460, 750, 1040, 1330. Under each: name, role in grey, and one grey line (38px): an / analyst / "builds it"; tuan / engineer / "built the app"; linh / founder / "wants proof"; hoa / marketing lead / "says 1.20M"; bao / sales lead / "says 1.35M".
- **Draw:** below the row, a contents box with four lines: "1  get the data in", "2  tables you can trust", "3  one number, every day", "4  show it and ship it".
- **Accent:** violet behind the contents line of chapter 3. No blue.
- **Bubbles:**
  - linh: "where does our revenue number come from?"
  - an: "give me one laptop. i will show you."

### Chapter 1: get the data in (stages 0 to 2)

#### `1-01-opener.js`

- **Reader gets:** chapter 1 brings the files and the bookings into one database file on an's laptop.
- **Caption:** `cChapter('chapter 1', 'get the data in', 'three files, one API, one database file')`.
- **People:** none.
- **Draw:** three sheets of paper (`listings.csv`, `users.csv`, `city_sheet.csv`) and a small plug labelled `booking API`, all with arrows to one cylinder `homestay.duckdb` on a drawn laptop.
- **Accent:** no extra violet. The arrow from the API may be blue.
- **Bubbles:** none.

#### `1-02-two-answers.js`

- **Reader gets:** the same bookings give two revenue numbers, because marketing counts paid ones and sales also counts pending ones.
- **Caption:** "linh asks for the quarter's revenue. she gets two answers."
- **People:** hoa (left, happy), linh (middle, unsure), bao (right, happy).
- **Draw:** a table with three columns, "status", "marketing", "sales". Row "paid": 1,200,000.00, 1,200,000.00. Row "pending (not paid yet)": a dash, 150,000.00. A line, then "total": 1.20M, 1.35M. Grey note: "january to march 2020. no tool shows an error."
- **Accent:** violet behind the pending 150,000.00. No blue.
- **Bubbles:**
  - hoa: "1.20M."
  - bao: "1.35M."
  - linh: "which one can i show the bank?"

#### `1-03-the-whole-stack.js`

- **Reader gets:** the plan: load the data raw, clean it, shape it, define revenue once, then show it on a page, all on one laptop.
- **Caption:** "an draws the whole road before building any of it"
- **People:** an (left, `point`, happy), tuan (right, neutral).
- **Draw:** a road of six boxes. Row 1: "files + booking API", "raw: as it arrived", "staging: clean, typed". Row 2: "star: bookings and what describes them", "`mart_daily_revenue`: the number", "dashboard". Arrows in between. The four boxes `raw` to `mart_daily_revenue` stand inside one big cylinder outline `homestay.duckdb`. Above everything a clock with the word "every day".
- **Accent:** violet behind `mart_daily_revenue`. No blue.
- **Bubbles:**
  - an: "follow one booking, from the app to the page."
  - tuan: "take 44. user 5, listing 2. here is a folder."

#### `1-04-raw-is-text.js`

- **Reader gets:** the raw layer keeps every value of a file as text, exactly as it arrived, so nothing is lost before you decide how to clean it.
- **Caption:** "first rule: copy the data exactly as it is, typing mistakes too"
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** left, a paper `city_sheet.csv` with the header and the first four data rows of block B. Arrow. Right, the table `raw.city_sheet` with columns `city`, `region`, `commission_pct`, `_loaded_at`; the same four rows, `12,5` and `Hanio` still there; `_loaded_at` drawn as a small clock in each row. Under them an editor window with:

```sql
create or replace table raw.city_sheet as
select *, current_timestamp as _loaded_at
from read_csv('source/city_sheet.csv', delim = ';',
              header = true, all_varchar = true)
```

  Two short lines beside it: "ask for a number: `try_cast('12,5' as decimal(4, 1))` gives `NULL`", "keep it as text: `12,5` is still there".
- **Accent:** violet behind `all_varchar = true`. No blue.
- **Bubbles:**
  - an: "hanio is wrong. shall i fix it now?"
  - tuan: "later, in SQL. raw is your proof."

#### `1-05-check-the-header.js`

- **Reader gets:** check the column names before you load a file, because a renamed column does not stop a load by itself.
- **Caption:** "one day somebody renames a column in the sheet. the load would not complain."
- **People:** bao (left, happy), an (right, `think`, unsure).
- **Draw:** two header lines, one under the other. "expected": `city`, `region`, `commission_pct`. "found": `city`, `region`, `commission`, the last one circled. Below, a gate (a drawn barrier) in front of a cylinder `raw`, closed. Terminal strip with the error in two lines: `ValueError: city_sheet.csv: missing columns ['commission_pct'],` / `unexpected columns ['commission']`.
- **Accent:** violet behind `missing columns ['commission_pct']`. The circle may be blue.
- **Bubbles:**
  - bao: "i made the name shorter. nicer, no?"
  - an: "my check reads the header first. it stopped."

#### `1-06-all-or-nothing.js`

- **Reader gets:** a transaction loads all three files or none, because half-new data is worse than old data.
- **Caption:** "three files arrive, two are broken. what is left in the warehouse?"
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** a table with columns `listings`, `users`, `city_sheet`. Row "before": 120, 1500, 6. Row "one by one, then an error": 10, 1500, 6 (10 crossed with a rough circle). Row "in one transaction": 120, 1500, 6 with a tick. Grey note: "listings.csv was cut to 10 rows. the city sheet lost a column." Below, an editor window with this Python:

```python
con.execute("begin")
try:
    ...  # check and load the three files
except Exception:
    con.execute("rollback")
    raise
con.execute("commit")
```

- **Accent:** violet behind the 10. No blue.
- **Bubbles:**
  - tuan: "old numbers agree with each other. mixed numbers lie."
  - an: "so: all three, or none."

#### `1-07-every-page.js`

- **Reader gets:** an API sends a long answer in pages, and reading only the first one loses rows without an error.
- **Caption:** "the bookings come from the app's API, ten at a time"
- **People:** an (left, `point`, happy), tuan (right, neutral).
- **Draw:** at the top a terminal with the request in three lines, quotes included: `$ curl "http://127.0.0.1:8765/v1/bookings` / `?updated_from=2020-01-04&updated_to=2020-01-05` / `&page=1"`. Grey note: "typed as one line. from 4 january, up to but not 5 january." Below, two sheets: sheet 1 "`page` 1", "10 bookings", "`next_page` 2", "`total` 17"; sheet 2 "`page` 2", "7 bookings", "`next_page` null", "`total` 17". An arrow from `next_page` 2 to sheet 2. Under both: "10 + 7 = 17. the same as `total`?" with a tick.
- **Accent:** violet behind `next_page` null. The arrow between the sheets is blue.
- **Bubbles:**
  - an: "page one looked complete."
  - tuan: "ask until next_page is empty. then count."

#### `1-08-worth-a-retry.js`

- **Reader gets:** try again when the server has a problem, waiting longer each time, but fix the request when the mistake is yours.
- **Caption:** "sometimes the API says no. an learns which no can change."
- **People:** an (right, happy).
- **Draw:** two columns. Left "`503`: the server has a problem" with a time line: try 1 cross, "wait 0.5 s", try 2 cross, "wait 1 s", try 3 tick `200`. Right "`400`: your request is wrong" with one try, a cross, and a stop sign shape with "do not repeat it. fix it." Below, two lines: "no answer at all: retry", "after 4 tries: stop with an error".
- **Accent:** violet behind "wait 1 s". No blue.
- **Bubbles:**
  - an: "a busy server needs a pause. a wrong question needs a new question."

#### `1-09-upsert.js`

- **Reader gets:** an upsert inserts a new booking and updates one that already exists, so each booking stays one row.
- **Caption:** "booking 44 arrives twice: pending on 4 january, paid on 5 january"
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** two small cards on the left: "4 jan: 44, pending, 244.26" and "5 jan: 44, paid, 244.26". Arrows to the table `raw.bookings` with columns `booking_id`, `status`, `amount`: one row, `44`, `pending` struck through and `paid` beside it, `244.26`. Grey note: "adding every row: 17 + 23 = 40 rows for 37 bookings". Below, an editor window:

```sql
insert into raw.bookings ...
on conflict (booking_id) do update set
    status = excluded.status,
    ...
```

  Label at `excluded`: "the row that just arrived".
- **Accent:** violet behind `on conflict (booking_id)`. No blue.
- **Bubbles:**
  - an: "new booking? insert. known booking? update."
  - tuan: "that is why it is called an upsert."

#### `1-10-load-it-again.js`

- **Reader gets:** with a guard on updated_at, an old version never replaces a newer one, so any day can be loaded twice.
- **Caption:** "an loads 4 january a second time. will booking 44 go back to pending?"
- **People:** linh (left, happy), an (right, happy).
- **Draw:** at the top a terminal: `$ uv run python -m pipeline.ingest_bookings --day 2020-01-04` / `2020-01-04: 17 bookings changed`. In the middle, a door into `raw.bookings`. In front: card "44, pending, updated 4 jan" with a cross. Inside: row "44, paid, updated 5 jan" with a tick. On the door the line `where excluded.updated_at >= bookings.updated_at`. At the bottom: "first week loaded: 105 bookings, one row each".
- **Accent:** violet behind the `where` line. No blue.
- **Bubbles:**
  - linh: "what if you press the button twice?"
  - an: "same rows. same number. nothing breaks."

#### `1-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 1 in one place.
- **Caption:** small grey "chapter 1", then "what an learned" at about 90px.
- **People:** an (left, happy).
- **Draw:** five lines, 50px, each with a rough bullet: "raw means as it arrived, nothing fixed"; "check the header before you load"; "all three files, or none"; "read every page, then count the rows"; "one row per booking, and loading again is safe".
- **Accent:** violet behind "loading again is safe". No blue.
- **Bubbles:**
  - an (`think:true`): "105 bookings are in. but hanoi is in the city sheet three times."

### Chapter 2: tables you can trust (stages 3 and 4)

#### `2-01-opener.js`

- **Reader gets:** chapter 2 turns raw text into clean tables that are easy to join.
- **Caption:** `cChapter('chapter 2', 'tables you can trust', 'the rows are in. now make them clean, and easy to join')`.
- **People:** none.
- **Draw:** left, a messy pile of papers with `Hanio`, `12,5` and `"244.26"` on them. An arrow through a rough box `dbt`. Right, a neat star: one box in the middle, three around it.
- **Accent:** no extra violet. The arrow may be blue.
- **Bubbles:** none.

#### `2-02-a-model-is-a-select.js`

- **Reader gets:** a dbt model is one select in one file, and dbt turns it into a view or a table with the file's name.
- **Caption:** "an writes a select. dbt does the create."
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** an editor window titled `stg_users.sql`:

```sql
select
    cast(user_id as integer) as user_id,
    username,
    country,
    cast(signed_up_on as date) as signed_up_on
from {{ source('raw', 'users') }}
```

  An arrow down labelled `uv run dbt build --select stg_users`. Below it a box `analytics.stg_users` with "view" and the row `5`, `guest_0005`, `VN`, `2019-11-15` under its column names. Grey note: "file name = name in the warehouse".
- **Accent:** violet behind the window title `stg_users.sql`. No blue.
- **Bubbles:**
  - an: "i never wrote create view."
  - tuan: "dbt adds that part for you."

#### `2-03-dbt-knows-the-order.js`

- **Reader gets:** source() and ref() tell dbt what each model reads, so dbt works out the build order by itself.
- **Caption:** "a model does not write table names by hand. it says what it reads."
- **People:** an (right, `point`, happy).
- **Draw:** a graph in four columns, left to right. Column 1 (sources): `listings`, `city_sheet`, `users`, `bookings`. Column 2: `stg_listings`, `stg_cities`, `stg_users`, `stg_bookings`, one arrow from each source. Column 3: `dim_listings` (arrows from `stg_listings` and `stg_cities`), `dim_users` (from `stg_users`), `fct_bookings` (from `stg_bookings`), `dim_dates` (no arrow in). Column 4: `mart_daily_revenue` (arrows from `dim_listings`, `fct_bookings` and `dim_dates`). Under the graph two lines: "`{{ source('raw', 'bookings') }}`: a table the pipeline loaded", "`{{ ref('stg_bookings') }}`: another model". The path from `bookings` to `mart_daily_revenue` is drawn thicker.
- **Accent:** violet behind `ref('stg_bookings')`. No blue.
- **Bubbles:**
  - an: "nobody has to remember the order now."

#### `2-04-money-is-decimal.js`

- **Reader gets:** a staging model gives each column a real type, and money must be decimal, because a double drifts by tiny amounts.
- **Caption:** "staging gives every column a real type. money needs a careful one."
- **People:** tuan (left, neutral), an (right, unsure).
- **Draw:** at the top a small before and after of booking 44: `amount` "244.26" (text), then an arrow, `amount` 244.26 (`decimal(12, 2)`). Below, a table titled "the paid amounts of the quarter, added up": row `cast(amount as double)`, 1200000.0000000324; row `cast(amount as decimal(12, 2))`, 1200000.00.
- **Accent:** violet behind the digits `0000000324`. No blue.
- **Bubbles:**
  - an: "where do the extra digits come from?"
  - tuan: "a double cannot store most cents exactly. decimal can."

#### `2-05-which-day-is-it.js`

- **Reader gets:** the times are in UTC, and keeping them as plain timestamps gives every laptop the same day.
- **Caption:** "a booking is stamped 23:03, UTC. on which day does it count?"
- **People:** an (left, `think`, unsure), tuan (right, neutral).
- **Draw:** in the middle the value `2020-01-04T23:03:49Z` with a grey note "Z = UTC, the reference time". Two arrows down. Left box `cast(... as timestamp)`: calendar page "4 january", a tick, "the same on every laptop". Right box `cast(... as timestamptz)`: calendar page "5 january", a cross, "on a laptop set to hanoi, 7 hours ahead". At the bottom: "in the quarter, 2,204 of 6,059 bookings would move to the next day". Grey note: "one example time, not booking 44".
- **Accent:** violet behind "2,204 of 6,059". No blue.
- **Bubbles:**
  - an: "so my laptop could move a sale?"
  - tuan: "about a third of them. keep UTC."

#### `2-06-six-rows-to-four.js`

- **Reader gets:** clean the values first and remove duplicates after, or the typing mistake stays as an extra row.
- **Caption:** "the sales team types the city sheet by hand. it has hanoi three times."
- **People:** bao (left, unsure), an (right, happy).
- **Draw:** left, the six rows of `raw.city_sheet` (columns `city`, `region`, `commission_pct`, values as in block B). Right, `stg_cities` with four rows: Da Nang, Central, 10.0; Hanoi, North, 12.5; Hoi An, Central, 9.5; Saigon, South, 11.0. Three lines from the rows Hanoi, Hanio, Hanoi join into the one Hanoi row. Below, an editor window:

```sql
select distinct
    case trim(city) when 'Hanio' then 'Hanoi'
        else trim(city) end as city,
    region,
    cast(replace(commission_pct, ',', '.')
        as decimal(4, 1)) as commission_pct
from {{ source('raw', 'city_sheet') }}
```

- **Accent:** violet behind the Hanoi row on the right. No blue.
- **Bubbles:**
  - bao: "hanio. sorry. it was late."
  - an: "fix first, then distinct. six rows become four."

#### `2-07-what-is-one-row.js`

- **Reader gets:** say what one row of a table stands for before you build it, then check it by counting.
- **Caption:** "before an builds a table, tuan asks one question"
- **People:** tuan (left, happy), an (right, `think`, neutral).
- **Draw:** a table of three rows: `fct_bookings`, "one row per booking"; `dim_listings`, "one row per listing"; `dim_dates`, "one row per day". Below, an editor window:

```sql
select count(*) as all_rows,
       count(distinct booking_id) as bookings
from analytics.fct_bookings
```

  and its answer: `all_rows` 105, `bookings` 105, with a hand-drawn "equal" sign between them and a tick. Grey note: "first week loaded". Small grey word next to the first table: "this is called the grain".
- **Accent:** violet behind "one row per booking". No blue.
- **Bubbles:**
  - tuan: "what is one row?"
  - an: "one booking. and i can count to prove it."

#### `2-08-the-star.js`

- **Reader gets:** a star has the events in the middle and the things that describe them around it, so any question is one join away.
- **Caption:** "the bookings go in the middle. what describes them goes around."
- **People:** hoa (left, happy), an (right, happy), both small (`s` about 0.5).
- **Draw:** centre box `fct_bookings` with booking 44: `booking_id` 44, `user_id` 5, `listing_id` 2, `paid_date` 2020-01-05, `nights` 2, `revenue` 244.26. Around it: `dim_listings` (2, Rooftop Studio 2, Hanoi), `dim_users` (5, guest_0005, VN), `dim_dates` (2020-01-05, Sunday). Lines from the centre with the key on each: `listing_id`, `user_id`, `paid_date`. Under it, the answer to hoa: "one join, one `sum(nights)`: 58" with the grey note "first week loaded".
- **Accent:** violet behind 58. No blue.
- **Bubbles:**
  - hoa: "how many nights were booked in hoi an?"
  - an: "nights in the middle, the city one step away."

#### `2-09-days-with-nothing.js`

- **Reader gets:** a table with every day in it keeps the days without bookings visible, as a zero and not as a gap.
- **Caption:** "a day with no bookings has no row. so a chart would skip it."
- **People:** an (right, happy).
- **Draw:** left, "from the bookings only": rows 2020-01-06 3,561.90; 2020-01-07 3,809.38; then nothing, with a dashed empty space. Right, "start from `dim_dates`": rows 2020-01-06 3,561.90; 2020-01-07 3,809.38; 2020-01-08 0.00; 2020-01-09 0.00. Grey note: "first week loaded: the 8th and 9th are not in yet". Below: "`dim_dates`: 91 rows, one for every day of the quarter", and the code

```sql
from analytics.dim_dates as d
left join analytics.fct_bookings as f
    on f.paid_date = d.date_day
```

- **Accent:** violet behind `left join`. No blue.
- **Bubbles:**
  - an: "a zero is a question. a gap is easy to miss."

#### `2-10-the-join-that-made-money.js`

- **Reader gets:** when one row matches three, its money is counted three times and no error appears, so count the rows before and after a join.
- **Caption:** "an tries the join with the city sheet as it was, with three hanoi rows"
- **People:** tuan (left, neutral), an (right, unsure).
- **Draw:** left, one row "booking 44, Hanoi, 244.26". Three lines to three sheet rows "Hanoi", "Hanoi (was Hanio)", "Hanoi". Right, three result rows of 244.26 and the sum 732.78 with a rough circle. Below, a small table: "before the join": 105 rows, 18,756.02; "after the join": 181 rows, 32,249.02. Grey note: "first week loaded".
- **Accent:** violet behind "181 rows". The circle may be blue.
- **Bubbles:**
  - an: "it ran. it looks normal. it is wrong."
  - tuan: "count the rows, join, count again."

#### `2-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 2 in one place.
- **Caption:** same layout as 1-11, with "chapter 2".
- **People:** an (left, happy).
- **Draw:** five lines: "a model is one select, dbt knows the order"; "money is decimal, time is UTC"; "clean first, then distinct"; "say what one row is"; "count the rows before and after a join".
- **Accent:** violet behind "say what one row is". No blue.
- **Bubbles:**
  - an (`think:true`): "i caught that one myself. who catches the next one?"

### Chapter 3: one number, every day (stages 5 and 6)

#### `3-01-opener.js`

- **Reader gets:** chapter 3 defines revenue once, tests it, and loads it day after day.
- **Caption:** `cChapter('chapter 3', 'one number, every day', 'the tables are built. now somebody has to guard them')`.
- **People:** none.
- **Draw:** a row of small calendar pages (1, 2, 3 ... 31) with an arrow through a drawn gate `tests` to one big box `revenue`.
- **Accent:** no extra violet. The arrow may be blue.
- **Bubbles:** none.

#### `3-02-a-test-looks-for-bad-rows.js`

- **Reader gets:** a data test is a query that looks for bad rows, and no rows back means it passed.
- **Caption:** "a data test is a query that looks for trouble"
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** a magnifying glass over a table, with "0 rows back: pass" and a tick, "1 row or more: fail" and a cross. Below, the four tests, each with the mistake it catches: `unique`, "booking 44 is there twice"; `not_null`, "a listing has no region"; `relationships`, "a booking points at a listing that does not exist"; `accepted_values`, "a status nobody planned for".
- **Accent:** violet behind "0 rows back: pass". No blue.
- **Bubbles:**
  - an: "so an empty answer is good news?"
  - tuan: "here, yes. it found nothing wrong."

#### `3-03-the-status-payed.js`

- **Reader gets:** dbt build stops at a failed test before it builds what depends on it, while dbt run builds everything and tests nothing.
- **Caption:** "suppose the app sends booking 44 with the status payed"
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** two lanes from the same bad row "44, `payed`". Lane 1, `dbt build`: `fct_bookings`, then a closed gate "FAIL 1", then `mart_daily_revenue` with "SKIP" and "still 18,756.02, from the last good build". Lane 2, `dbt run`: `fct_bookings`, no gate, `mart_daily_revenue` with "18,511.76" and the words `Completed successfully`. Under the lanes: "missing: 244.26". Grey note: "first week loaded".
- **Accent:** violet behind 18,511.76. No blue.
- **Bubbles:**
  - an: "the second one says successfully."
  - tuan: "it built. nobody asked if it was right."

#### `3-04-a-metric-is-a-rule.js`

- **Reader gets:** a metric is a written rule about which rows count, which column to add up and which date they belong to.
- **Caption:** "an puts three real bookings on the table"
- **People:** hoa (left, happy), bao (middle, unsure), an (right, `point`, happy), `s` about 0.5.
- **Draw:** the table of block E with columns `booking_id`, `status`, `amount`, `revenue`. Beside or under it, three sums: "marketing: paid", 244.26; "sales: paid + pending", 391.40; "agreed: `sum(revenue)`", 244.26. Below, an editor window titled `fct_bookings.sql` with one line: `case when status = 'paid' then amount else 0 end as revenue`.
- **Accent:** violet behind that line. No blue.
- **Bubbles:**
  - bao: "46 will pay. i am sure."
  - an: "then it counts when they pay. written once, here."

#### `3-05-the-day-it-was-paid.js`

- **Reader gets:** revenue belongs to the day the guest paid, and a refund takes it off that same day, so an old day can go down.
- **Caption:** "booking 31 was paid on 5 january and refunded on 6 january"
- **People:** hoa (left, unsure), an (right, happy).
- **Draw:** at the top booking 44 on a small time line: "4 jan: booked", "5 jan: paid", with the arrow "revenue counts here" at 5 jan. Below, two printed reports side by side, both titled "Hanoi, 5 january": report 1 "loaded through the 5th": 550.52, 4 paid bookings; report 2 "loaded through the 6th": 502.52, 3 paid bookings. Between them a slip: "booking 31 refunded, 48.00".
- **Accent:** violet behind 502.52. The arrow at 5 jan may be blue.
- **Bubbles:**
  - hoa: "yesterday this said 550."
  - an: "a guest got 48 back. each was right on its day."

#### `3-06-prove-it.js`

- **Reader gets:** the last test compares the paid money at the start of the road with the revenue at the end, so a lost or doubled booking shows up.
- **Caption:** "linh wants proof. so an compares the end with the beginning."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** the road as a line of boxes: `raw.bookings`, staging, star, `mart_daily_revenue`. A pair of scales over it, with 18,756.02 on both sides, the left side labelled "paid amounts in raw", the right "revenue in the mart". Below, a terminal: `$ uv run dbt build` / `...` / `18 of 18 PASS assert_revenue_matches_raw` / `Done. PASS=18 WARN=0 ERROR=0 SKIP=0`. Grey notes: "first week loaded"; "it compares totals. money on the wrong day would still pass."
- **Accent:** violet behind `PASS assert_revenue_matches_raw`. No blue.
- **Bubbles:**
  - linh: "so nothing got lost on the way?"
  - an: "not one dollar. and it checks at every build."

#### `3-07-nothing-sold.js`

- **Reader gets:** if one step fails, the steps after it must not run, or missing data looks like a day without sales.
- **Caption:** "8 january. the API is down. somebody runs all three steps and does not look."
- **People:** hoa (left, unsure), an (right, unsure).
- **Draw:** two rows of three boxes `ingest`, `load`, `transform`. Row 1 "by hand": `ingest` with a cross, `load` with a tick, `transform` with a tick, then a small table: 2020-01-07 3,809.38; 2020-01-08 0.00. Row 2 "with a runner": `ingest` with a cross, then a stop line, `load` and `transform` dashed ("not started"). Grey note under row 1: "the real 8 january: 2,839.12 from 13 paid bookings".
- **Accent:** violet behind 0.00. No blue.
- **Bubbles:**
  - hoa: "we sold nothing on the 8th?"
  - an: "we did. the bookings never arrived. next time, stop."

#### `3-08-write-down-every-run.js`

- **Reader gets:** each run ends with an exit code for other programs and leaves a row in a log, written before the work starts.
- **Caption:** "how does anybody know if last night worked? the run writes it down."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** left, a terminal: `$ uv run python -m pipeline.run_daily --day 2020-01-08` / `...` / `$ echo $?` / `1`, with labels "0: it worked", "anything else: it failed". Right or below, the table `ops.pipeline_runs`, columns `run_day`, `status`: 2020-01-08 `failed`; 2020-01-08 `success`, with the grey note "first with the API down, then again with it up". Under it a small time line of one row: "before the work: `running`", "after: `success` or `failed`", "laptop dies: it stays `running`".
- **Accent:** violet behind "before the work: `running`". No blue.
- **Bubbles:**
  - tuan: "why write the row before the work?"
  - an: "a crash cannot write anything after."

#### `3-09-start-again-from-the-sixth.js`

- **Reader gets:** a backfill loads many days, oldest first, and after a failure you start again from the day that failed.
- **Caption:** "a backfill loads many days in one go. this one stops in the middle."
- **People:** an (right, happy).
- **Draw:** a calendar strip of ten boxes, 1 to 10 january. Days 1 to 5 with a tick and the counts 14, 16, 18, 17, 23; day 6 with a cross; days 7 to 10 empty and dashed. Above it the first command, in a terminal, on two lines with a backslash at the end of the first: `$ uv run python -m pipeline.backfill \` / `    --from 2020-01-01 --to 2020-01-10`. Below it the second: `$ uv run python -m pipeline.backfill \` / `    --from 2020-01-06 --to 2020-01-10`, with an arrow to day 6. Grey note: "each day is loaded, then the models are built once, at the end".
- **Accent:** violet behind `--from 2020-01-06`. The arrow is blue.
- **Bubbles:**
  - an: "nothing to delete. nothing to clean. just go on."

#### `3-10-the-quarter.js`

- **Reader gets:** with all 91 days loaded, both old numbers and the agreed one come from the same table, and everyone can see why they differ.
- **Caption:** "then an loads the whole quarter"
- **People:** bao (left, happy), an (middle, happy), hoa (right, happy), `s` about 0.5.
- **Draw:** a terminal: `$ uv run python -m pipeline.backfill \` / `    --from 2020-01-01 --to 2020-03-31` / `...` / `Done. PASS=18 WARN=0 ERROR=0 SKIP=0` / `91 days loaded`. Below, a table with three columns: `marketing` 1200000.00, `sales` 1350000.00, `agreed` 1200000.00. Grey line: "the difference: 150,000.00 of pending bookings, not paid yet".
- **Accent:** violet behind the agreed 1200000.00. No blue.
- **Bubbles:**
  - bao: "my number was the hope."
  - hoa: "and mine was the money."
  - an: "revenue is the money. agreed?"

#### `3-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 3 in one place.
- **Caption:** same layout as 1-11, with "chapter 3".
- **People:** an (left, happy).
- **Draw:** five lines: "a test looks for bad rows, none is good"; "use dbt build, not dbt run"; "revenue is paid, on the day it was paid"; "stop at the first step that fails"; "write down every run, before it starts".
- **Accent:** violet behind "revenue is paid, on the day it was paid". No blue.
- **Bubbles:**
  - an (`think:true`): "it works. but only when i type the command."

### Chapter 4: show it and ship it (stages 7 to 9)

#### `4-01-opener.js`

- **Reader gets:** chapter 4 gives the run a schedule, the number a page, and the project a repo of its own.
- **Caption:** `cChapter('chapter 4', 'show it and ship it', 'it works on one laptop, for one person. not for long')`.
- **People:** none.
- **Draw:** three doodles in a row with arrows: a clock (01:00), a browser window with a line chart, a box with a ribbon labelled `homestay-stack`.
- **Accent:** no extra violet. One arrow may be blue.
- **Bubbles:** none.

#### `4-02-the-same-three-steps.js`

- **Reader gets:** Airflow runs the same three commands as tasks, and adds a clock, retries and a history.
- **Caption:** "airflow is a program that starts other programs on time"
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** two rows. "`run_daily.py`": a hand on a key, then `ingest`, `load`, `transform` in one box. "the DAG `homestay_daily`": a clock "every day, 01:00 UTC", then three separate boxes `ingest`, `load`, `transform` with arrows. Three grey notes under the second row: "starts itself", "tries again", "remembers every run". Below, an editor window titled `dags/homestay_daily.py`:

```python
BashOperator(
    task_id="ingest",
    bash_command="python -m pipeline.steps ingest --day {{ ds }}",
    cwd=STACK_DIR,
)
...
ingest >> load >> transform
```

- **Accent:** violet behind `ingest >> load >> transform`. No blue.
- **Bubbles:**
  - an: "there is no SQL in it."
  - tuan: "good. the DAG only says when, and in what order."

#### `4-03-three-tries.js`

- **Reader gets:** two retries mean three tries, and when a task fails for good, the tasks after it never start.
- **Caption:** "suppose load fails at one in the morning. who wakes up?"
- **People:** an (right, `rest`, happy), next to a small moon and a closed laptop on a table.
- **Draw:** three boxes. `ingest`: tick, `success`. `load`: three crosses in a row with "wait 5 min" between them, then `failed`. `transform`: dashed, `upstream_failed`, "never started". Above, the setting `"retries": 2, "retry_delay": timedelta(minutes=5)`. At the bottom, "the dashboard keeps the last good numbers".
- **Accent:** violet behind "3 tries", written next to the crosses. No blue.
- **Bubbles:**
  - an (`think:true`): "it tries again without me. and it never builds on half the data."

#### `4-04-which-day.js`

- **Reader gets:** a day can be loaded only when it is over, so the run that starts on the 11th loads the 10th.
- **Caption:** "at 01:00 on 11 january a run starts. which day does it load?"
- **People:** an (left, `think`, neutral), tuan (right, happy).
- **Draw:** a time line with three ticks at 01:00: 10 jan, 11 jan, 12 jan. The stretch from the 10th to the 11th is marked. At its start: "`{{ ds }}` = `2020-01-10`". At its end: "the run starts". Below, a table with columns "schedule" and "`ds` of the run that starts 11 january": `CronDataIntervalTimetable("0 1 * * *", timezone="UTC")`, `2020-01-10`, tick; `"0 1 * * *"`, `2020-01-11`, cross and "the day has only begun". Write the long schedule on two lines, broken after the comma. Grey note: "airflow 3. in airflow 2 the plain text gave the day before."
- **Accent:** violet behind the stretch from the 10th to the 11th. No blue.
- **Bubbles:**
  - an: "the 11th?"
  - tuan: "the 11th is one hour old. load the 10th."

#### `4-05-a-page-is-a-script.js`

- **Reader gets:** a Streamlit page is a Python file that runs again from the top each time somebody changes a filter.
- **Caption:** "hoa and bao will not write SQL. they need a page."
- **People:** hoa (left, `point` at the filter, happy), an (right, happy).
- **Draw:** left, a browser window `localhost:8501`: heading `Homestay revenue`, a drop-down `City` with `Hanoi`, two big numbers `Revenue` `$461,677` and `Paid bookings` `1,861`, a small rising line. Right, an editor window titled `dashboard/app.py`:

```python
choice = st.selectbox("City", ...)
frame = daily_revenue(...)
left.metric("Revenue", ...)
st.line_chart(frame, ...)
```

  A curved arrow from the drop-down back to the first line of the script, labelled "runs again from the top". Grey notes: "`daily_revenue` reads `mart_daily_revenue`"; "whole quarter loaded".
- **Accent:** violet behind `$461,677`. The arrow is blue.
- **Bubbles:**
  - hoa: "i pick hanoi, and everything changes."
  - an: "it opens the warehouse, reads, and closes it."

#### `4-06-say-what-it-means.js`

- **Reader gets:** a number needs its meaning next to it, or the next reader will guess a different rule.
- **Caption:** "the same number on two pages. which one would you believe?"
- **People:** bao (left, neutral), linh (right, happy).
- **Draw:** two browser windows. Left: only `$1,200,000`. Right: `Homestay revenue`, `Data through 2020-03-31`, `Revenue` `$1,200,000`, `Paid bookings` `4,779`, a rising line, and under it in three lines: "Revenue is the amount of bookings" / "whose status is paid, counted on" / "the day they were paid." Labels with short lines on the right page: "how old?", "what does it mean?".
- **Accent:** violet behind the definition. No blue.
- **Bubbles:**
  - bao: "so pending is not in it. now i know."
  - linh: "i can read this one without calling an."

#### `4-07-how-fresh-is-it.js`

- **Reader gets:** the page must say through which day the data goes, and it reads that from the run log, because the revenue table has rows for empty days too.
- **Caption:** "suppose the run for 31 march had failed. what should the page say?"
- **People:** tuan (left, neutral), an (right, `point`, happy).
- **Draw:** two sources side by side. Left, `mart_daily_revenue`: rows for 2020-03-31: Da Nang 0.00, Hanoi 0.00, Hoi An 0.00, Saigon 0.00; under it "newest day: 2020-03-31" with a cross. Right, `ops.pipeline_runs`: 2020-03-31 `failed`, 2020-03-30 `success`, 2020-03-29 `success`; under it "newest good day: 2020-03-30" with a tick. Below, a browser strip: a warning box in two lines, `Data through 2020-03-30. The last run,` / `for 2020-03-31, did not finish`, and `$1,177,396`.
- **Accent:** violet behind `Data through 2020-03-30`. No blue.
- **Bubbles:**
  - tuan: "four zeros. they look like a quiet day."
  - an: "keep the old number, and say it is old."

#### `4-08-a-test-must-be-able-to-fail.js`

- **Reader gets:** a test of the code runs the whole pipeline in a temporary warehouse, and you trust it only after you have seen it fail.
- **Caption:** "an breaks the code on purpose, to see if the tests notice"
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** at the top an editor window titled `tests/test_pipeline.py`:

```python
def test_rerun_changes_nothing(stack):
    counts = "select count(*), sum(revenue) from ..."
    stack.run_day("2020-01-04")
    first = stack.query(counts)
    stack.run_day("2020-01-04")
    assert stack.query(counts) == first
```

  In the middle, one line of `mart_daily_revenue.sql` with its end struck through: `on p.paid_date = d.date_day` followed by the struck-through `and p.city = c.city`. Two terminal strips: before, `$ uv run pytest -q` / `3 passed`; after, `$ uv run pytest -q` / `2 failed, 1 passed`. Grey notes: "`stack`: an empty warehouse and its own API, for each test"; "without that part, every city gets the money of every city".
- **Accent:** violet behind `2 failed, 1 passed`. No blue.
- **Bubbles:**
  - an: "red. good. now i trust the green."
  - tuan: "put the line back."

#### `4-09-a-clean-machine.js`

- **Reader gets:** CI runs the checks on a new, empty machine for each change, so it finds what only works on your laptop.
- **Caption:** "it works on an's laptop. does it work on a computer that has nothing?"
- **People:** an (right, happy), small.
- **Draw:** left, an editor window titled `.github/workflows/ci.yml`:

```yaml
on:
  push:
    branches: [main]
  pull_request:
...
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: astral-sh/setup-uv@v10.4.2
      - run: uv venv --python 3.12
      - run: uv pip install -r requirements.txt
      - run: uv run ruff check .
      - run: uv run pytest
```

  Next to the six steps, six labels: "1 get the code", "2 get uv", "3 a new environment", "4 the packages", "5 read the code for mistakes", "6 run the tests". A small empty computer next to it with "starts empty". At the bottom, two lines: "a step fails: the rest do not run", "the pull request gets a red cross. blocking the merge needs a rule on main."
- **Accent:** violet behind "starts empty". No blue.
- **Bubbles:**
  - an: "it finds the file i forgot to commit."

#### `4-10-a-stranger-can-run-it.js`

- **Reader gets:** a project is finished when somebody else can clone it, follow the README and get green checks.
- **Caption:** "an copies the project into a repo of its own, then plays the stranger"
- **People:** tuan (left, `wave`, happy), an (right, happy), small.
- **Draw:** two terminals. The first, "make the repo": `$ cp -R stack ~/homestay-stack` / `$ cd ~/homestay-stack` / `$ git init -b main` / `$ git add .` / `$ git commit -m "Homestay analytics stack"`. The second, "be the stranger": `$ git clone ~/homestay-stack /tmp/stranger` / `$ cd /tmp/stranger` / `$ uv venv --python 3.12` / `$ uv pip install -r requirements.txt` / `$ uv run ruff check .` / `All checks passed!` / `$ uv run pytest` / `3 passed`. Beside them: "in: code, SQL, tests, source files, README" and "out: `warehouse/`, `.venv/`. rebuilt by the pipeline or installed again".
- **Accent:** violet behind `3 passed`. No blue.
- **Bubbles:**
  - tuan: "and the data?"
  - an: "stays out. the pipeline builds it again."

#### `4-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 4 in one place.
- **Caption:** same layout as 1-11, with "chapter 4".
- **People:** an (left, happy).
- **Draw:** five lines: "the schedule says when, the code says what"; "load a day only when it is over"; "say what the number means, and how old it is"; "a test must be able to fail"; "done means a stranger can run it".
- **Accent:** violet behind "a stranger can run it". No blue.
- **Bubbles:**
  - an (`think:true`): "i knew every piece. now i know how they fit."

### Epilogue

#### `5-01-the-same-question.js`

- **Reader gets:** the same question now has one answer, and an can show each step behind it.
- **Caption:** "epilogue: linh asks the same question again"
- **People:** linh, hoa, bao, an in one row, `s` about 0.5, all happy. Labels under the feet.
- **Draw:** above them one large browser window that everybody looks at: `Homestay revenue`, `Data through 2020-03-31`, `$1,200,000`. From it a thin line runs back to the left through four small boxes: "dashboard", "mart", "star", "raw", and ends at a card "booking 44: 244.26". So the road of page 1-03 is now drawn backwards.
- **Accent:** violet behind `$1,200,000`. The line back to booking 44 is blue.
- **Bubbles:**
  - linh: "what was our revenue this quarter?"
  - hoa: "1.20M."
  - bao: "1.20M. and 0.15M still to come, i hope."
  - an: "pick any booking. i can show you the road."

#### `5-02-the-end.js`

- **Reader gets:** the story is over, and the free course is where you build this stack yourself.
- **Caption:** "the end" by hand at about 130px, then "you have seen every step. now build it." at 56px.
- **People:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, all happy, an `wave`. Names under the feet.
- **Draw:** a box with, at 50px, "the course: capstone", then `https://marklearndata.com/courses/#capstone` on its own line, then in grey "10 stages, on your own laptop. mac, or windows with WSL. no cloud account needed."
- **Accent:** violet behind the address. No blue.
- **Bubbles:** none.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble or a window, bubbles overlapping faces or each
other, a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent data.
Compare every command, query, table and number with this brief, character by character. Check that
each number that depends on the loaded days has its grey note. Count the violet swipes (one at most)
and blue marks (one at most). Re-render until clean (usually two passes).

## Build the PDF

Only after all 48 pages are done and checked:

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/pdf.mjs comics/capstone/images pdfs/capstone-comic.pdf
```

It binds every PNG in `comics/capstone/images/` in file-name order. After adding or removing a page,
also update the `<img>` list in `comics/capstone/index.html`.
