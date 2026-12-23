# Comic brief: "data ingestion, drawn"

A 48-page comic for the course "Learn data ingestion". It is one comic in a series. The first one,
"the analytics stack, drawn", lives in `comics/analytics-stack/`. This one keeps its format, its
cast and its company.

The format is a picture-book comic: portrait pages, one panel per page, a big narration line at the
top, stick people talking in speech bubbles, lots of white space, one beat per page. The drawing
style is Mark's own (the `draw-like-me` kit): ink on white, rough.js, Architects Daughter
handwriting, a violet highlighter and one blue accent.

Take the format only. Do not copy the characters of any comic outside this series, or its setting, jokes or wording.

You do not need to read the course. Everything a page shows is in this file. The commands, code,
counts and error messages come from the course and were checked against its code (Python 3.13,
DuckDB 2.0.1, requests 2.34.2, dlt 1.33.0). Copy them exactly, do not improvise.

## Files

- Page scripts: `comics/ingestion/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/ingestion/src/2-03-wait-longer.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
  Use exactly the file names in the page list.
- Each script writes `comics/ingestion/images/<same name>.png`. The PDF binds the PNGs in file-name
  order, so `images/` must hold only pages.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/ingestion/images/2-03-wait-longer.png
// kit: tools/comic-kit.js
// Reader gets: <the sentence from the page list>
```

- Render only your own files, from the repo root, with Node 22 (the default `node` may be 18, which
  Playwright refuses):

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/ingestion/src/2-*.js
```

  Never run `tools/render.mjs` with no arguments: that re-renders every deck slide and every comic.
  If `tools/node_modules` is missing, run `npm ci` once inside `tools/`, with Node 22.

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is
  `comics/analytics-stack/images/0-02-cast.png`). Read it, never edit it.

## Helpers

From `tools/render.mjs` (see `tools/README.md`): `rect ell line curve arrow highlight text
signature person lines cyl frame`, colours `INK GREY BLUE VIOLET`, canvas size `W H`.

- `frame(x,y,w,h,'terminal',title)` draws a terminal window and returns the y where its content starts.
  `'editor'` draws a code file, `'browser'` a web page.
- `lines(arr,x,y,size,lh)` prints several lines of code or output.
- `cyl(x,y,w,h)` draws a database.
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
   The figure's hair top is at `gy-790*s`; point bubble tails there. On pages with much code or data,
   `s` 0.45 to 0.55 and `gy` about 1880 is fine.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case. Code, commands, file names, column names, data values and error
   messages keep their real casing. Smallest text 38px. Captions 60 to 70px, bubbles 44 to 52px,
   code 38 to 46px.
6. Real data on screens and papers. The rows, numbers, code and output must match this brief.
7. One violet `highlight()` per page at most, behind the thing that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). Chapter
   openers already use the violet swipe inside `cChapter`, so add no other there.
8. No logos: write a tool name by hand in a rough box.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is exactly 11 pages: an opener page (`cChapter`, then a small doodle), 9 story pages,
    and a last page "what an learned" that recaps the chapter in 5 short lines.

Extra rules for this comic, because many pages show code and data:

11. In a terminal, `$ ` stands in front of what a person types. Lines without `$` are output.
12. The handwriting font is not monospaced. For tables, place each column with its own `text()` call
    at a fixed x. Indent code by moving x (about 40px per level), not with leading spaces.
13. Break code only where this brief breaks it. A line at 38px holds about 68 characters.
14. In JS strings, escape backslashes and inner quotes. Then compare the PNG with this brief
    character by character: one wrong quote makes a line of code false.
15. Code uses straight quotes. Bubbles and captions may use `\u2019`.
16. Draw ticks and crosses with `curve`/`line`, not with special characters.
17. Never write "he" or "she" for an; write "an" or "they". Names are lowercase on the page.
18. Two things are called a cursor. The **page cursor** is `next_cursor`: it gets the next page of one
    answer. The **cursor field** is the column `updated_at`: it shows what changed. Always use the full
    name on a page, never "cursor" alone in our own words. Code keeps its own names.
19. Do not name or draw any company, tool or repo that is not in this brief.

## Story

**When.** The company is the small homestay booking app in Hanoi from the first comic. an works in one
warehouse and everybody uses its numbers. How the data gets there was never an's problem: tuan has an
old script that copies it. One morning the copy is missing, linh asks how many bookings came in
yesterday, and an has no answer. tuan is tired of the script and hands the job over. an has to learn
**ingestion**: get data out of its source (extract) and into the warehouse (load), every day.

**The practice copy.** an does not learn on the live app, which has 100M bookings. tuan gives an a small
practice copy of the booking API: 500 bookings and four recorded days, 10 to 13 January 2020, that
can be replayed one day at a time. Every count in this comic is from the practice copy, except the
two numbers on page 2-05 that say "the real app". Page 1-02 explains this once.

**The cast.** All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | In this comic |
| --- | --- | --- |
| an | analyst | The main character, on almost every page. Knows SQL and some Python. Learns every idea. |
| tuan | engineer | Built the app and its booking API. Hands over the copy job. Calm, dry, short sentences. |
| linh | founder | Asks one question at the start and gets the answer in 4-10. Not technical. |
| hoa | marketing lead | Types the list of homestays by hand in a sheet, typos included. |
| bao | sales lead | Cancels bookings with guests on the phone. Believes a doubled revenue number at once. |

**The arc.** Each chapter stands alone, and each picks up where the last one ended.

1. *get the first copy* (course stages 0 to 2). The copy is missing. an learns extract and load, brings in
   hoa's sheet and the payment files, then asks the API for all its pages. Ends: every source is in,
   once, by hand.
2. *fail, wait, remember* (stages 3 and 4). The API is busy and requests fail, so an teaches the script to
   wait and try again. Copying everything each day is too much, so it learns to fetch only what
   changed. Ends: the pipeline remembers where it stopped.
3. *nothing lost, nothing doubled* (stages 5 and 6). A load runs twice, rows arrive late, bookings vanish,
   and one morning the fields have new names. an makes each surprise harmless. Ends: bad rows wait in
   quarantine, good rows load.
4. *it runs without you* (stages 7 and 8). an rebuilds the pipeline with the library dlt, sees what it
   takes over and what it does not, then gives the pipeline a clock, checks and one safe order of steps. Ends:
   linh gets the answer before asking twice.

Epilogue: more sources are coming. Which tool? an knows which questions stay the same with every tool.

## Sample data

### Block A: the three sources and the four days

Sources: the booking API (tuan), `listings.csv` (hoa's sheet), one payments file per day.
The warehouse is one DuckDB file. Write "warehouse (DuckDB)".

| Day | Date | Bookings in the API | Newest `updated_at` |
| --- | --- | --- | --- |
| 1 | 2020-01-10 | 500 | 2020-01-10T23:59:30Z |
| 2 | 2020-01-11 | 540 | 2020-01-11T22:20:00Z |
| 3 | 2020-01-12 | 567 | 2020-01-12T22:00:00Z |
| 4 | 2020-01-13 | 587 | 2020-01-13T19:20:00Z |

The API answers with all the bookings that exist on that day. The address is `http://127.0.0.1:8765`,
because the practice copy runs on an's own laptop. `Z` at the end of a time means UTC.

### Block B: booking 44 (the first comic's row)

As the API sends it (user 5 books listing 2):

```
{"id": 44, "user_id": 5, "listing_id": 2,
 "status": "paid", "nights": 2, "amount": 1240000,
 "contact": {"country": "VN", "language": "vi"},
 "extras": [],
 "created_at": "2020-01-04T09:30:00Z",
 "updated_at": "2020-01-04T09:30:00Z"}
```

After the first small load into `raw_bookings`, which keeps four fields:

| id | user_id | listing_id | created_at |
| --- | --- | --- | --- |
| 44 | 5 | 2 | 2020-01-04 09:30:00 |

Amounts are Vietnamese dong. Write them as plain numbers.

### Block C: hoa's sheet, `listings.csv` (12 rows)

```
listing_id;name;city;district_code;commission_pct
1;Lotus House;Hanoi;001;12.5
2;Old Quarter Loft;Hanio;002;12,5
3;West Lake Studio;Hanoi;003;10
```

Further down: `8;Pasteur Flat;Saigon;761;n/a` and `12;Harbor Room;Hai Phong;303;` (empty commission).
Loaded as it is into `raw_listings`, all text. `stg_listings` is built from it with types:
`district_code` stays the text `002`, `commission_pct` `12,5` becomes the number `12.50`, `n/a` becomes `NULL`.
The typo `Hanio` stays in both tables. Do not draw it fixed.

Of the 12 commissions, 11 have text. A plain `TRY_CAST` reads 7 of them. With `replace(..., ',', '.')`
first, it reads 10. The one left is `n/a`.

### Block D: the payment files

| File | Payments |
| --- | --- |
| payments_2020-01-10.jsonl | 39 |
| payments_2020-01-11.jsonl | 44 |
| payments_2020-01-12.jsonl | 36 |

Total 119. Two lines of the first file, each cut into four lines here to fit:

```
{"payment_id": "pay_0001", "booking_id": 440,
 "amount": 3330000,
 "method": {"type": "card", "last4": "1508"},
 "paid_at": "2020-01-10T00:37:00Z"}
{"payment_id": "pay_0002", "booking_id": 448,
 "amount": 850000,
 "method": {"type": "cash"},
 "paid_at": "2020-01-10T00:10:00Z"}
```

The 44 payments of 2020-01-11 add up to 77660000. Loaded twice by appending: 88 rows, 155320000.

### Block E: status codes

200 it worked. 400 your request is wrong. 401 the key is missing or wrong. 404 nothing at this path.
429 you ask too often. 500, 502, 503, 504 a problem on the server side.

### Block F: the flaky run (10 pages, 15 requests, 5 failures)

| Request | Page | Answer | Wait after it |
| --- | --- | --- | --- |
| 1, 2, 3 | 1, 2, 3 | 200 | |
| 4 | 4 | 503 | 1 s |
| 5, 6 | 4, 5 | 200 | |
| 7 | 6 | 429, `Retry-After: 1` | 1 s |
| 8 | 6 | 503 (second failure in a row) | 2 s |
| 9, 10, 11 | 6, 7, 8 | 200 | |
| 12 | 9 | 503 | 1 s |
| 13 | 9 | 200 | |
| 14 | 10 | 429, `Retry-After: 1` | 1 s |
| 15 | 10 | 200 | |

### Block G: how many rows, in which situation

The same day gives different counts for different methods. Never mix rows of this table.

| Situation | Day 1 | Day 2 | Day 3 | Run again |
| --- | --- | --- | --- | --- |
| Full load, rows moved | 500 | 540 | 567 | the same again |
| By hand, from the watermark on (ch 2) | 500 | 68 | | 1 (day 2 again) |
| Day 3 from the watermark, no lookback | | | 46 | |
| Day 3 with a lookback of 3 hours | | | 56 | |
| dlt incremental, fetched | 500 | 68 | 46 | 1 (day 3 again) |
| dlt incremental, loaded | 500 | 65 | 45 | 0 |
| Whole pipeline by hand (4-10), fetched | 500 | 68 | 56 | 7 (day 3 again) |
| Whole pipeline by hand, rows in table | 500 | 540 | 570 | 570 |
| Whole pipeline by hand, marked deleted | 0 | 0 | 3 | 3 |

Day 2: 68 rows = 40 new + 25 changed + 3 that an already had (498, 499, 500). 65 are new or changed.
570 rows on day 3 = 567 that exist + 3 marked as deleted.

### Block H: bookings with a story

| Booking | What happens |
| --- | --- |
| 401 | `paid` on day 1. Cancelled on day 2. `created_at` stays `2020-01-09T08:30:00Z`, `updated_at` moves to `2020-01-11T01:00:00Z`. |
| 498, 499, 500 | All three have `updated_at` `2020-01-10T23:59:30Z`, the newest time of day 1. |
| 501 | Has that same `updated_at`, but the API shows it only on day 2. |
| 502 | New on day 2, `pending`, `updated_at` `2020-01-11T00:10:00Z`. |
| 121, 122 | Cancelled at 20:15 and 20:40 on 11 January. The API shows it only on day 3 (late rows). |
| 77, 305, 460 | Gone from the API on day 3 (hard deletes). |

### Block I: day 4, the new shape

Booking 570 is the last old one, 571 the first new one. Day 4 has 20 new bookings, 571 to 590.

| 570 has | 571 has |
| --- | --- |
| `nights` 4 | no `nights` |
| no `night_count` | `night_count` 5 |
| no `channel` | `channel` `app` |

The other fields have the same names in both.

Odd values: 575 has `amount` as the text `"2250000"` (a number in quotes: repair it). 577 and 588 have `amount` `"n/a"`.
583 has an empty `listing_id`. So 577, 583 and 588 go to quarantine: 20 rows = 17 good + 3 bad.

### Block J: dlt

dlt is a Python library for extract and load. Booking 5, trimmed:

```
{"id": 5, "contact": {"country": "FR", "language": "fr"},
 "extras": [{"code": "motorbike", "price": 150000}]}
```

becomes a row in `raw.bookings` (`id` 5, `contact__country` FR, `contact__language` fr) and a row in the child
table `raw.bookings__extras` (`code` motorbike, `price` 150000). `_dlt_id` in the first equals `_dlt_parent_id` in
the second. Do not draw a real key value; draw the same small mark on both. For day 1: 500 bookings and 420 extras.

### Facts to keep

- `requests` does not raise an error on 401 or 500. `raise_for_status()` does.
- `requests` has no timeout of its own. `timeout=10` gives up after 10 silent seconds.
- Our loop with `max_attempts=5` sends at most 5 requests, so it waits at most 4 times. The library's `Retry(total=5)` sends at most 6.
- In the API, `updated_since` means "from this moment on" (`>=`), and `updated_until` means "before" (`<`).
- dlt adds rows by default (`append`). `merge` needs a `primary_key`.
- dlt does not catch late rows unless you set `lag`, and it does not see deleted rows.
- dlt accepts every change of shape by default (`evolve`).

## Page list

48 pages: 2 front, 4 x 11 chapter pages, 2 epilogue. "Accent" says where the one violet swipe and
the optional blue mark go.

### Front matter

#### `0-01-cover.js`

- **Reader gets:** this is a comic about carrying data from its sources into a warehouse, every day.
- **Caption:** no `cCaption`. Title by hand, about 120px, two lines: "data ingestion," and "drawn". Under it in grey, 50px: "a comic in four chapters".
- **People:** an (label "an"), happy, in the middle, `point` at the warehouse.
- **Draw:** left, three sources stacked: a box "booking API", a paper `listings.csv`, a paper `payments_2020-01-10.jsonl`. Right, a big `cyl` "warehouse". One arrow from each source to the warehouse. On the arrow of the API travels a small paper strip `44 | 5 | 2 | 2020-01-04`.
- **Accent:** violet behind the strip. No blue.
- **Bubbles:** none.

#### `0-02-cast.js`

- **Reader gets:** who is in the story, and what the four chapters teach.
- **Caption:** "the same homestay booking app in hanoi. this time: how the data gets in."
- **People:** an, tuan, linh, hoa, bao in one row, `s` about 0.55, x at 170, 460, 750, 1040, 1330. Under each: name, role in grey, and one grey line (38px): an / analyst / "gets a new job"; tuan / engineer / "owns the API"; linh / founder / "asks questions"; hoa / marketing lead / "types the sheet"; bao / sales lead / "loves big sums".
- **Draw:** below the row, a contents box with four lines: "1  get the first copy", "2  fail, wait, remember", "3  nothing lost, nothing doubled", "4  it runs without you".
- **Accent:** violet behind the contents line of chapter 1. No blue.
- **Bubbles:**
  - tuan: "my copy script is old. you take it."
  - an: "i only ever used the tables."

### Chapter 1: get the first copy (stages 0 to 2)

#### `1-01-opener.js`

- **Reader gets:** chapter 1 is about getting data out of three kinds of sources and into the warehouse for the first time.
- **Caption:** `cChapter('chapter 1', 'get the first copy', 'the morning the numbers were missing')`.
- **People:** none.
- **Draw:** an empty `cyl` labelled "warehouse" with a small cobweb, and beside it a table card `raw_bookings` with a header row (id, user_id, listing_id, created_at) and no rows, "0 rows".
- **Accent:** no extra violet. No blue.
- **Bubbles:** none.

#### `1-02-no-copy-today.js`

- **Reader gets:** the answers live in the app database, but questions belong on a copy, and someone has to make that copy every day.
- **Caption:** "one morning the copy did not arrive. linh has a question anyway."
- **People:** linh (left, happy), an (middle, unsure), tuan (right, neutral), `s` about 0.6.
- **Draw:** above them, left a `cyl` "app db" with a small phone beside it ("guests book here, keep it fast"), right a `cyl` "warehouse" ("questions go here"). Between them a dashed arrow with a gap in the middle, "the daily copy". Grey box under the arrow: "practice copy: 500 bookings, 4 recorded days, replayed one by one".
- **Accent:** violet behind "the daily copy". The dashed arrow is blue.
- **Bubbles:**
  - linh: "how many bookings did we have yesterday?"
  - an: "i can't say. the copy is missing."
  - tuan: "learn it on a small practice copy. then the job is yours."

#### `1-03-extract-and-load.js`

- **Reader gets:** ingestion is two steps: extract gets a copy out of the source, and load puts it into the warehouse as it is.
- **Caption:** "the job has a name: ingestion. it has two steps."
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** left to right: a rough box "booking API", a paper with block B's JSON trimmed to three lines (`{"id": 44, "user_id": 5,` / `"listing_id": 2, ...` / `"created_at": "2020-01-04T09:30:00Z"}`), then a `cyl` "warehouse" holding the four-column row 44 from block B in a table card `raw_bookings`. The arrow from the API box to the paper is labelled "extract", the arrow from the paper into the warehouse "load". Below, two name tags: "`raw_` = as the source sent it", "`stg_` = cleaned later, inside the warehouse".
- **Accent:** violet behind `raw_`. No blue.
- **Bubbles:**
  - an: "why keep it raw? it's messy."
  - tuan: "if your cleaning is wrong, you start again from raw."

#### `1-04-a-csv-is-text.js`

- **Reader gets:** a CSV file has no types, so load every column as text and do not let a tool guess.
- **Caption:** "the list of homestays is not in the app. hoa types it in a sheet."
- **People:** hoa (left, happy), an (right, `think`, unsure).
- **Draw:** a paper `listings.csv` with the header and the three rows of block C. Three small notes with lines to the values: at `Hanio` "typo", at `002` "a code, not the number 2", at `12,5` "comma or point?". Below, an editor with the SQL:

```
CREATE TABLE raw_listings AS
SELECT *
FROM read_csv('listings.csv', delim = ';',
              header = true, all_varchar = true);
```

- **Accent:** violet behind `all_varchar = true`. Blue circle around `002`.
- **Bubbles:**
  - hoa: "it's fine! i typed it myself."
  - an: "everything comes in as text. nobody guesses."

#### `1-05-try-cast.js`

- **Reader gets:** TRY_CAST turns text it cannot read into NULL without a word, so count the values before and after.
- **Caption:** "next, a clean table with real types. one function hides its mistakes."
- **People:** an (happy), alone, at the bottom.
- **Draw:** three rows, each a small arrow diagram: `CAST('12,5' AS DECIMAL(5,2))` leads to a stop sign "error, everything stops"; `TRY_CAST('12,5' AS DECIMAL(5,2))` leads to `NULL` "no error, value gone"; the same with `replace(commission_pct, ',', '.')` inside, written as `TRY_CAST(replace(` / `commission_pct, ',', '.') AS DECIMAL(5,2))`, leads to `12.50`. Below, three counters in a row: "rows 12", "with text 11", "numbers 7", then an arrow "after replace" to "numbers 10". Grey note: "the last one is n/a. it stays NULL."
- **Accent:** violet behind "numbers 7". No blue.
- **Bubbles:**
  - an: "four values vanished, and nothing complained. so i count."

#### `1-06-an-object-in-a-line.js`

- **Reader gets:** JSON Lines holds one object per line, and an object inside it can be opened into columns.
- **Caption:** "payments come as one file per day. each line is one payment."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** a paper `payments_2020-01-10.jsonl` with the two payments of block D, broken as in block D. An arrow down to a table card `raw_payments` with columns `payment_id`, `method_type`, `card_last4` and rows `pay_0001 | card | 1508` and `pay_0002 | cash | NULL`. Labels on the arrow: `method.type AS method_type`, `method.last4 AS card_last4`. A small separate box: "`Z` means UTC. keep it: `paid_at AT TIME ZONE 'UTC'`".
- **Accent:** violet behind the `method` object of `pay_0001`. No blue.
- **Bubbles:**
  - an: "a box inside a box. a dot opens it."
  - tuan: "cash has no last4. so you get NULL, not an error."

#### `1-07-a-folder-of-files.js`

- **Reader gets:** one pattern loads a whole folder of files, and two extra columns say where each row came from and when.
- **Caption:** "three days, three files, one load."
- **People:** an (happy).
- **Draw:** three papers with name and count from block D (39, 44, 36). All three arrows meet in one table card `raw_payments`, "119 rows", with columns `payment_id`, `source_file`, `loaded_at` and the row `pay_0040 | payments_2020-01-11.jsonl | the time of the load` (last cell in grey). Above the arrows the pattern in an editor strip: `read_json('payments_*.jsonl', filename = true)`. Grey note at `*`: "* means any text".
- **Accent:** violet behind the column name `source_file`. No blue.
- **Bubbles:**
  - an: "a number looks wrong? now i know which file to open."

#### `1-08-check-the-status.js`

- **Reader gets:** every API answer has a status code, and a refused request can look like an empty source if you do not check it.
- **Caption:** "bookings come from an API. an sends a request and gets nothing back."
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** top, an editor in three lines: `r = requests.get(f"{base_url}/v2/bookings", timeout=10)` / `rows = r.json().get("data", [])` / `print(r.status_code, rows)` and its output `401 []`. Middle, the answer as an envelope: outside "401", inside `{"error": "missing or wrong API key"}`. Below, the fix in two strips: `r.raise_for_status()` with "stops on every 4xx and 5xx", and `Authorization: Bearer <key>` with "read the key from an environment variable, never write it in the code".
- **Accent:** violet behind `401 []`. Blue arrow from `401` to the envelope.
- **Bubbles:**
  - an: "no bookings at all?"
  - tuan: "you were not let in. always check the code first."

#### `1-09-pages-that-shift.js`

- **Reader gets:** page numbers shift when a new row arrives while you read, but a page cursor is a bookmark that stays in place.
- **Caption:** "500 bookings come in pages. and the list moves while an reads it."
- **People:** an (`point` at the lower drawing, happy), `s` about 0.5.
- **Draw:** two strips. Strip 1, "page numbers, newest first": page 1 as a stack `500 ... 451`; a small arrow drops `501` on top; page 2 as a stack `451, 450 ... `. The two `451` are joined by a line, "again!". Strip 2, "page cursor, oldest change first": page 1 ends, a bookmark ribbon labelled `next_cursor` "after this row", page 2 goes on right after it. Grey note: "send `next_cursor` back unchanged. stop when it is null."
- **Accent:** violet behind the ribbon `next_cursor`. Blue circle around the second `451`.
- **Bubbles:**
  - an: "a bookmark doesn't care who joins the front of the line."

#### `1-10-all-or-nothing-file.js`

- **Reader gets:** write to a temporary file and rename it at the end, so a half-written file never looks complete.
- **Caption:** "an saves the raw rows to a file first. what if it stops in the middle?"
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** two lanes. Lane 1, "straight to the file": `bookings.jsonl` torn off halfway, "looks finished. it is not." with a cross. Lane 2, "temporary name first": `bookings.jsonl.tmp` filling up, then an arrow "all rows are in: rename" to `bookings.jsonl`, with a tick. Below, one line of code: `os.replace(tmp, path)`. Grey note: "if it fails, the old file is untouched".
- **Accent:** violet behind `.tmp`. No blue.
- **Bubbles:**
  - tuan: "so the real name means: this file is complete."
  - an: "all of it, or none of it."

#### `1-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 1 in one place.
- **Caption:** small grey "chapter 1", then "what an learned" at about 90px, as in the first comic.
- **People:** an (left, happy).
- **Draw:** five lines, 50px, each with a rough bullet: "extract a copy, load it raw, clean it later"; "files are text: do not let a tool guess types"; "count values before and after a cast"; "check the status code before you trust the answer"; "follow the page cursor, rename the file at the end".
- **Accent:** violet behind "load it raw". No blue.
- **Bubbles:**
  - an (`think:true`): "it worked once, with me watching. tomorrow?"

### Chapter 2: fail, wait, remember (stages 3 and 4)

#### `2-01-opener.js`

- **Reader gets:** chapter 2 is about a pipeline that survives failed requests and fetches only what changed.
- **Caption:** `cChapter('chapter 2', 'fail, wait, remember', 'the first copy is in. now do it again every day')`.
- **People:** none.
- **Draw:** three small doodles in a row joined by arrows: a broken arrow with `503`, a clock, a paper note pinned to a `cyl` that says "stopped here".
- **Accent:** no extra violet. The last arrow may be blue.
- **Bubbles:** none.

#### `2-02-retry-or-fix.js`

- **Reader gets:** retry failures that can go away by themselves, and fix the ones that are your own mistake.
- **Caption:** "the API is busy today. some requests fail. is a second try worth it?"
- **People:** tuan (left, neutral), an (right, `think`).
- **Draw:** two trays. Tray 1 "try again": `429` "too many requests", `500 502 503 504` "server trouble", "timeout", "lost connection". Tray 2 "stop and fix": `400` "wrong parameter", `401` "wrong key", `404` "wrong address". Below, one line of code: `return status in {429, 500, 502, 503, 504}`.
- **Accent:** violet behind `429`. No blue.
- **Bubbles:**
  - an: "429 starts with a 4, but i should try again?"
  - tuan: "yes. it only means: slow down."

#### `2-03-wait-longer.js`

- **Reader gets:** wait longer after each failure, up to a limit, and obey the server when it says how long.
- **Caption:** "asking again at once only makes a busy server busier."
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** a row of growing bars labelled `1 2 4 8 16 30 30` with "seconds" under it, the last two cut by a dashed line "never longer than 30". Below, a small answer card: `429 Too Many Requests` / `Retry-After: 1`, with a label "the server says when. it wins over your own rule."
- **Accent:** violet behind `Retry-After: 1`. Blue arrow along the growing bars.
- **Bubbles:**
  - an: "double the wait each time. that's called backoff."
  - tuan: "after a few tries, stop and raise the error. loudly."

#### `2-04-ten-pages-fifteen-requests.js`

- **Reader gets:** with retries, a run with five failed requests still brings home all ten pages.
- **Caption:** "an runs it against a server that keeps failing."
- **People:** an (happy), `s` about 0.5.
- **Draw:** the 15 requests of block F as a strip of 15 small boxes in two or three rows. Each box holds the request number, "page n" and the answer code. The five failures have a cross and "wait 1 s" or "wait 2 s" under them. At the end a stack of ten sheets, "10 pages, 500 bookings". Grey box: "the requests library can also do this: `Retry` + `HTTPAdapter` + `session.mount`".
- **Accent:** violet behind "10 pages, 500 bookings". Blue circle around box 8 (page 6, 503, wait 2 s).
- **Bubbles:**
  - an: "five failures, and nothing is missing."

#### `2-05-all-or-only-changes.js`

- **Reader gets:** a full load moves every row each day, while an incremental load moves only what is new or changed.
- **Caption:** "day 2. does an really have to carry everything again?"
- **People:** an (left, `think`), tuan (right, neutral), `s` about 0.5.
- **Draw:** two trucks, drawn with rough boxes and circles. Truck 1, "full load": "540 rows, 6 requests". Truck 2, smaller, "incremental load": "68 rows, 1 request". Under truck 1: "simple. sees deletes. grows with the table." Under truck 2: "small. you must remember where you stopped. misses deletes." Grey line: "the real app: 100M bookings, about 10,000 new a day".
- **Accent:** violet behind "68 rows". No blue.
- **Bubbles:**
  - an: "for hoa's 12 homestays i just take them all."
  - tuan: "right. small table, full load."

#### `2-06-swap-the-table.js`

- **Reader gets:** fill a new table beside the old one and swap the names at the end, so nobody ever sees a half-full table.
- **Caption:** "even a full load can hurt, if you empty the table first."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** three numbered steps with table cards. "1 fill" `raw_bookings_new` filling up while `raw_bookings` stands untouched. "2 swap" an editor:

```
BEGIN;
DROP TABLE IF EXISTS raw_bookings;
ALTER TABLE raw_bookings_new RENAME TO raw_bookings;
COMMIT;
```

  "3 done" one card `raw_bookings`, "540 rows". Grey note: "it fails in step 1? yesterday's table is still there."
- **Accent:** violet behind `RENAME TO raw_bookings`. No blue.
- **Bubbles:**
  - linh: "my chart never went blank."
  - an: "the new table waits backstage until it is full."

#### `2-07-which-column-moves.js`

- **Reader gets:** to find changes, follow the column that moves whenever a row changes: updated_at, not id or created_at.
- **Caption:** "fetch only what changed. but how do you see a change?"
- **People:** bao (left, happy, a small phone drawn beside the head), an (right, happy).
- **Draw:** booking 401 on two cards, "day 1" and "day 2", each with four rows: `id 401`, `status`, `created_at`, `updated_at`. Day 1: `paid`, `2020-01-09T08:30:00Z`, `2020-01-09T08:30:00Z`. Day 2: `cancelled`, `2020-01-09T08:30:00Z`, `2020-01-11T01:00:00Z`. Notes on the right: at `id` "never moves", at `created_at` "never moves", at `updated_at` "moves with every change: our cursor field".
- **Accent:** violet behind the day 2 `updated_at`. Blue arrow from the day 1 `updated_at` to the day 2 one.
- **Bubbles:**
  - bao: "booking 401 called. they cancelled."
  - an: "with created_at, i would never have noticed."

#### `2-08-the-watermark.js`

- **Reader gets:** the watermark is the newest updated_at you have loaded, and the state is that value saved for the next run.
- **Caption:** "an marks how far the load came, like the line a high tide leaves on a wall."
- **People:** an (`point` at the line), happy.
- **Draw:** a wall with booking slips stacked up to a line. The line is labelled "watermark: `2020-01-10T23:59:30Z`". Beside it a table card `_ingest_state` with columns `stream`, `cursor_value` and the row `bookings | 2020-01-10T23:59:30Z`, labelled "the state: saved for the next run". Below, one line of code: `newest = max(row["updated_at"] for row in rows)`. Grey note: "from the rows, never from your own clock. no rows? keep the old value."
- **Accent:** violet behind the watermark value on the wall. No blue.
- **Bubbles:**
  - an: "tomorrow i start from this line."

#### `2-09-the-tie.js`

- **Reader gets:** ask for changes from the watermark on, not after it, because another row can share that same second.
- **Caption:** "booking 501 has the same second as the watermark. it showed up a day later."
- **People:** an (left, unsure), tuan (right, happy).
- **Draw:** a time line of `updated_at`. At `23:59:30` a vertical line "watermark" with slips 498, 499, 500 stacked on it, and slip 501 on the same line. To the right 502 at `00:10`. Below, two rows: "later than (`>`): 64 rows, 501 is lost" with a cross; "from then on (`>=`): 68 rows, 501 is in" with a tick. Grey note: "the API: `updated_since=2020-01-10T23:59:30Z` means `>=`".
- **Accent:** violet behind "68 rows, 501 is in". Blue circle around slip 501.
- **Bubbles:**
  - an: "then 498, 499 and 500 come twice."
  - tuan: "a row twice can be fixed. a lost row can't."

#### `2-10-save-it-last.js`

- **Reader gets:** save the new watermark only after the rows are loaded, so a failed run fetches them again instead of losing them.
- **Caption:** "four steps, and the order matters."
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** a loop of four numbered boxes: "1 read the state", "2 fetch what changed", "3 load the rows", "4 save the new state". A small lightning bolt between 3 and 4 with the note "stops here? the next run fetches them again. fine." Below, three output strips: "day 1" `500 rows fetched`, "day 2" `68 rows fetched`, "day 2 again" `1 rows fetched`.
- **Accent:** violet behind "4 save the new state". No blue.
- **Bubbles:**
  - tuan: "what if you save the state first, and then it crashes?"
  - an: "then those rows are marked done, and never come."

#### `2-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 2 in one place.
- **Caption:** same layout as 1-11, with "chapter 2".
- **People:** an (left, happy).
- **Draw:** five lines: "retry what can heal, fix what is your mistake"; "wait longer each time, then give up loudly"; "small table: full load. big table: only changes"; "follow updated_at, from the watermark on"; "load first, save the state last".
- **Accent:** violet behind "save the state last". No blue.
- **Bubbles:**
  - an (`think:true`): "some rows now come twice. is that really fine?"

### Chapter 3: nothing lost, nothing doubled (stages 5 and 6)

#### `3-01-opener.js`

- **Reader gets:** chapter 3 is about loads that can run twice, miss nothing, and survive a change in the source.
- **Caption:** `cChapter('chapter 3', 'nothing lost, nothing doubled', 'the pipeline remembers. now real life happens to it')`.
- **People:** none.
- **Draw:** three slips on a table: two identical slips `44` side by side, a dashed empty outline `77`, and a slip `571` with an odd zigzag edge.
- **Accent:** no extra violet. No blue.
- **Bubbles:** none.

#### `3-02-loaded-twice.js`

- **Reader gets:** a load that only adds rows doubles the numbers when it runs twice, and no error tells you.
- **Caption:** "the payments of 11 january were loaded twice. nothing failed."
- **People:** bao (left, happy, `wave`), an (right, unsure).
- **Draw:** two table cards `raw_payments`. "run 1": "44 rows", "sum 77660000". "run 2": "88 rows", "sum 155320000". Between them an arrow "same file again". A terminal strip under both: "errors: none" in grey. At the bottom a definition box: "idempotent: run it twice, get the same table as once".
- **Accent:** violet behind "88 rows". No blue.
- **Bubbles:**
  - bao: "revenue doubled! best day ever!"
  - an: "it's the same day. twice."

#### `3-03-keep-the-latest.js`

- **Reader gets:** you can keep every version in a raw log and build a clean table with only the newest version of each booking.
- **Caption:** "first way out: keep every version, show only the newest."
- **People:** an (happy), `s` about 0.5.
- **Draw:** left, a table card `raw_bookings_log`: `401 | paid | 2020-01-09 08:30`, `502 | pending | 2020-01-11 00:10`, `401 | cancelled | 2020-01-11 01:00`. Right, `stg_bookings`: `401 | cancelled`, `502 | pending`. Between them an editor:

```
SELECT *
FROM raw_bookings_log
QUALIFY row_number() OVER (
  PARTITION BY id
  ORDER BY updated_at DESC
) = 1;
```

  Notes: at `PARTITION BY id` "one pile per booking", at `= 1` "keep the top slip".
- **Accent:** violet behind `401 | cancelled` in `stg_bookings`. No blue.
- **Bubbles:**
  - an: "the log may grow. people query the clean table."

#### `3-04-merge.js`

- **Reader gets:** a merge compares rows by key: a known booking is updated, a new one is inserted, so a second run changes nothing.
- **Caption:** "second way out: compare by id, then update or insert."
- **People:** an (left, happy), tuan (right, neutral), `s` about 0.5.
- **Draw:** a small batch card (`401 cancelled`, `502 pending`) and the table `bookings` before (`401 paid`) and after (`401 cancelled`, `502 pending`). An editor (the column lists are left out: draw the `...` as shown):

```
MERGE INTO bookings AS t
USING new_bookings AS s
ON t.id = s.id
WHEN MATCHED AND s.updated_at >= t.updated_at
  THEN UPDATE ...
WHEN NOT MATCHED
  THEN INSERT ...
```

  Notes: at `ON t.id = s.id` "same booking?", at `s.updated_at >= t.updated_at` "an old version never wins". Grey note: "one row per id in the batch".
- **Accent:** violet behind `ON t.id = s.id`. Blue arrow from `401 cancelled` in the batch to `401` in the table.
- **Bubbles:**
  - tuan: "run it again."
  - an: "same table. now twice is boring, and boring is good."

#### `3-05-one-envelope.js`

- **Reader gets:** a transaction makes several steps count as one, so a crash in the middle undoes them all.
- **Caption:** "a payment file is the whole truth about its day. so an replaces the day."
- **People:** an (left, happy), tuan (right, neutral), `s` about 0.5.
- **Draw:** a big envelope. Inside it an editor:

```
BEGIN;
DELETE FROM raw_payments
WHERE paid_on = '2020-01-11';
INSERT INTO raw_payments ...
COMMIT;
```

  A bolt between `DELETE` and `INSERT` with an arrow out of the envelope to `ROLLBACK`, "everything is back as it was". Below, a second, smaller envelope with two slips inside: "the rows" and "the new watermark", labelled "these two belong together too". Grey note: "`paid_on` = the day of the file".
- **Accent:** violet behind `COMMIT;`. Blue arrow to `ROLLBACK`.
- **Bubbles:**
  - tuan: "and if it dies after the delete?"
  - an: "then nothing happened. then i raise the error."

#### `3-06-late-rows.js`

- **Reader gets:** some changes arrive late, behind the watermark, so start each fetch a few hours earlier.
- **Caption:** "booking 121 was cancelled at 20:15. the API only shows it a day later."
- **People:** an (left, `think`), tuan (right, neutral), `s` about 0.5.
- **Draw:** a time line of 11 January. A vertical line at `22:20` "watermark". Slips 121 at `20:15` and 122 at `20:40` to its left, "late rows". A shaded band (light grey hatching) from `19:20` to `22:20`, "look back 3 hours". Below, two rows: "day 3 from the watermark: 46 rows, 121 stays paid" with a cross; "day 3 with the lookback: 56 rows, 121 is cancelled" with a tick.
- **Accent:** violet behind "56 rows". Blue circle around slip 121.
- **Bubbles:**
  - tuan: "one of my servers was offline. sorry."
  - an: "i get ten extra rows. the merge doesn't mind."

#### `3-07-missing-bookings.js`

- **Reader gets:** a deleted row leaves no change to fetch, so compare the lists of ids and mark what is gone.
- **Caption:** "booking 77 is gone from the app. nothing told the warehouse."
- **People:** an (left, happy), tuan (right, happy), `s` about 0.55.
- **Draw:** two columns of ids: "ours" `76 77 78 ... 305 ... 460` and "in the API now" `76 78 ...`. Lines join equal ids. 77, 305 and 460 have no partner. Below, the row in `bookings`: `77 | paid | is_deleted true`, note "mark it, do not remove it". Guard box: "the API's list is empty? that is a broken extract. stop."
- **Accent:** violet behind `is_deleted true`. Blue circle around `77` in "ours".
- **Bubbles:**
  - an: "a deleted row can't say it changed."
  - tuan: "so ask me for every id, and compare."

#### `3-08-new-shape.js`

- **Reader gets:** a source can add, remove, rename or retype a field without warning, and the quiet changes are the dangerous ones.
- **Caption:** "13 january. tuan ships a new version of the app. nobody tells an."
- **People:** tuan (left, happy), an (right, unsure), `s` about 0.5.
- **Draw:** two field lists side by side, booking 570 and booking 571 (block I): 570: `id`, `listing_id`, `nights 4`, `amount 1680000`. 571: `id`, `listing_id`, `night_count 5`, `amount 2950000`, `channel app`. Lines join `id`, `listing_id` and `amount`. Below, what the old load does: "`channel`: ignored, no error", "`nights`: NULL, no error", "`amount` \"n/a\" in booking 577: stops".
- **Accent:** violet behind "NULL, no error". Blue arrow from `nights` to `night_count`.
- **Bubbles:**
  - tuan: "small cleanup. better names!"
  - an: "my new bookings have no nights."

#### `3-09-two-names-one-column.js`

- **Reader gets:** keep the old and the new field in the raw table, and join them into one column for everyone else.
- **Caption:** "an does not fight the change. the raw table makes room for it."
- **People:** an (happy), `s` about 0.5.
- **Draw:** first a strip: `ALTER TABLE raw_bookings ADD COLUMN "night_count" BIGINT`. Then a table card `raw_bookings` with `id | nights | night_count`: `570 | 4 | NULL`, `571 | NULL | 5`. An arrow through the expression `coalesce(night_count, nights) AS nights` to a card `stg_bookings` with `id | nights`: `570 | 4`, `571 | 5`. Grey note at `coalesce`: "the first value that is not NULL".
- **Accent:** violet behind `coalesce(night_count, nights)`. No blue.
- **Bubbles:**
  - an: "two names at the source. one name for everybody here."

#### `3-10-quarantine.js`

- **Reader gets:** rows that break a rule go to a separate place with a reason, while the good rows still load.
- **Caption:** "20 new bookings stand at the gate. an checks each one."
- **People:** an at the gate (middle, `point`), tuan (right, neutral), `s` about 0.5.
- **Draw:** a gate with a sign "amount is a number? listing_id is filled?". Left, a queue "20 rows". Through the gate, a table "17 good rows". To the side, a fenced box "quarantine" with three slips and reasons: `577` "amount is not a number: 'n/a'", `583` "listing_id is empty", `588` "amount is not a number: 'n/a'". Under it the sum "20 = 17 + 3". Small note: "575 sent \"2250000\" in quotes. that one is safe to repair."
- **Accent:** violet behind "20 = 17 + 3". No blue.
- **Bubbles:**
  - tuan: "why not write 0 for n/a?"
  - an: "0 is a real number. it would be a lie."

#### `3-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 3 in one place.
- **Caption:** same layout as 1-11, with "chapter 3".
- **People:** an (left, happy).
- **Draw:** five lines: "running twice must change nothing: merge by key"; "one transaction: all of it or none of it"; "look back a little for late rows"; "compare ids to find deleted rows"; "set bad rows aside, with a reason".
- **Accent:** violet behind "running twice must change nothing". No blue.
- **Bubbles:**
  - an (`think:true`): "that is a lot of code to look after."

### Chapter 4: it runs without you (stages 7 and 8)

#### `4-01-opener.js`

- **Reader gets:** chapter 4 is about a library that does much of the work, and a pipeline that runs alone every morning.
- **Caption:** `cChapter('chapter 4', 'it runs without you', 'first a library, then a clock')`.
- **People:** none.
- **Draw:** a rough box "dlt" with a small conveyor belt through it, and next to it an alarm clock at 6:00.
- **Accent:** no extra violet. No blue.
- **Bubbles:** none.

#### `4-02-hello-dlt.js`

- **Reader gets:** dlt is a Python library that takes your rows, works out the tables and types, and loads them, nested data included.
- **Caption:** "tuan shows an a library that does this job: dlt."
- **People:** tuan (left, happy), an (right, happy), `s` about 0.5.
- **Draw:** an editor with `pipeline.run(rows, table_name="bookings")`. Below, booking 5 as trimmed JSON (block J, two lines). Two arrows from it: `contact` to the card `raw.bookings` with `id 5`, `contact__country FR`, `contact__language fr`; `extras` to the card `raw.bookings__extras` with `code motorbike`, `price 150000`. The same small key mark on both cards, joined by a line, "`_dlt_id` = `_dlt_parent_id`".
- **Accent:** violet behind `bookings__extras`. Blue: the line between the two key marks.
- **Bubbles:**
  - an: "i never wrote a CREATE TABLE."
  - tuan: "a list inside a row becomes its own table."

#### `4-03-append-replace-merge.js`

- **Reader gets:** one setting says what happens to the rows already there, and the default simply adds.
- **Caption:** "an loads day 1, then day 3. one setting changes the result."
- **People:** an (happy), `s` about 0.55.
- **Draw:** the setting `write_disposition=` at the top, and under it three columns with a table card each. `"append"`: "1067 rows", "adds below. this is the default." `"replace"`: "567 rows", "old rows out, new rows in." `"merge"`: "570 rows", "updates and inserts. needs `primary_key=\"id\"`." Grey note under merge: "3 deleted bookings are still in it".
- **Accent:** violet behind `primary_key="id"`. Blue circle around "1067 rows".
- **Bubbles:**
  - an: "the default doubles my rows. good to know today, not on friday."

#### `4-04-dlt-remembers.js`

- **Reader gets:** dlt saves the watermark for you, but you still send it to the API and you still handle late rows.
- **Caption:** "dlt also remembers where it stopped. an still has a part to do."
- **People:** an (left, `think`), tuan (right, happy), `s` about 0.5.
- **Draw:** an editor:

```
@dlt.resource(primary_key="id",
              write_disposition="merge")
def bookings(updated_at=
        dlt.sources.incremental("updated_at")):
    yield fetch_bookings(base_url,
        since=updated_at.last_value)
```

  Labels: at `incremental("updated_at")` "dlt keeps the watermark", at `since=` "you send it". Below a small table: "day 1: fetched 500, loaded 500", "day 2: fetched 68, loaded 65", "day 3: fetched 46, loaded 45". Grey note: "late rows need `lag=10800` (3 hours). deleted rows: still your job."
- **Accent:** violet behind `since=updated_at.last_value`. No blue.
- **Bubbles:**
  - an: "68 came, 65 went in?"
  - tuan: "it knew the three from yesterday and dropped them."

#### `4-05-describe-the-api.js`

- **Reader gets:** instead of writing request code, you can describe the API to dlt: the key, the pages, the rows and what changed.
- **Caption:** "or an describes the API, and dlt writes the requests."
- **People:** an (happy), `s` about 0.5.
- **Draw:** an editor with five parts of the config:

```
"auth": {"type": "bearer", "token": api_key}
"paginator": {"type": "cursor",
  "cursor_path": "next_cursor", "cursor_param": "cursor"}
"data_selector": "data"
"params": {"updated_since": "{incremental.start_value}"}
"incremental": {"cursor_path": "updated_at",
  "initial_value": "2019-01-01T00:00:00Z"}
```

  Beside each part the thing it replaces, in the reader's words: "send the key", "get the next page", "where the rows are", "send the saved value to the API", "remember the newest updated_at". At the bottom: "retries for 429 and 5xx: included".
- **Accent:** violet behind `"paginator"`. No blue.
- **Bubbles:**
  - an: "my page loop, my retries, my state. now it's a description."

#### `4-06-freeze.js`

- **Reader gets:** by default dlt accepts every surprise, so a schema contract says which changes must stop the load.
- **Caption:** "booking 577 arrives with an amount of n/a. what does dlt do?"
- **People:** an (left, happy), tuan (right, unsure), `s` about 0.5.
- **Draw:** two lanes. Lane 1, "default: evolve": a card `raw.bookings` with `id | amount | amount__v_text` and the row `577 | NULL | n/a`, note "a new column, and nobody was told". Lane 2, "with a contract": the code `schema_contract={"data_type": "freeze"}` and a stop sign with the message on two lines: ``Can't add variant column `amount__v_text` for`` / ``table `bookings` because `data_types` are frozen.`` Grey note: "nothing of that load goes in. clear it with `abort-packages` before the next run."
- **Accent:** violet behind `"freeze"`. No blue.
- **Bubbles:**
  - tuan: "you want it to stop?"
  - an: "yes. new columns may come. a broken amount may not."

#### `4-07-the-clock.js`

- **Reader gets:** a scheduler starts the pipeline each day and reads its exit code, so an error must never be hidden.
- **Caption:** "a scheduler starts the run at 6:00. it only knows what the exit code says."
- **People:** an (right, happy, waving from the side), `s` about 0.55.
- **Draw:** a row of five day boxes `mon tue wed thu fri`. mon and tue have a tick and "exit 0". wed has a cross and "exit 1", "watermark stays at tue". thu has a tick, "exit 0", "loads wed + thu". fri has a tick. Below, two small code cards: `except Exception: print("oops")` with "exit 0. everyone thinks it worked." and a cross; `except Exception: ... raise` with "exit 1. someone gets told." and a tick.
- **Accent:** violet behind "loads wed + thu". Blue arrow from wed to thu.
- **Bubbles:**
  - an: "a failed day is not a lost day. a hidden one is."

#### `4-08-four-checks.js`

- **Reader gets:** a run can succeed and still load bad data, so check the table after each load and name what failed.
- **Caption:** "exit code 0, and still wrong. so an asks the table four questions."
- **People:** an (left, `point`), linh (right, neutral), `s` about 0.5.
- **Draw:** a checklist with name, question, result. The example is the morning of 13 January, when the last run loaded nothing and the table still holds day 2. `row_count` "as many rows as the source?" "540, source 567" cross. `unique_id` "each id once?" tick. `listing_id_filled` "never empty?" tick. `fresh` "newest row under 24 hours old?" "2020-01-11 22:20" cross. Under it a result strip: `["row_count", "fresh"]`.
- **Accent:** violet behind the result strip. No blue.
- **Bubbles:**
  - linh: "so the number on my screen is old?"
  - an: "yes. and now it tells us, before you ask."

#### `4-09-backfill.js`

- **Reader gets:** to load an old period again, cut it into windows that meet exactly, so nothing is missed and nothing comes twice.
- **Caption:** "an fixed a bug. the old days must be loaded again. that is a backfill."
- **People:** an (happy), `s` about 0.55.
- **Draw:** a time line from `2019-12-30` to `2020-01-11` cut into three blocks: `2019-12-30` to `2020-01-03` "32 bookings", `2020-01-03` to `2020-01-07` "198 bookings", `2020-01-07` to `2020-01-11` "270 bookings". Under it "32 + 198 + 270 = 500". Zoom on one border, `2020-01-07`: a filled dot at the start of the right block, "included", and an open dot at the end of the left block, "not included". Code strip: `updated_since <= updated_at < updated_until`.
- **Accent:** violet behind "= 500". Blue circle around the border at `2020-01-07`.
- **Bubbles:**
  - an: "one window fails? i repeat one window, not all of it."

#### `4-10-the-whole-run.js`

- **Reader gets:** the whole pipeline is six steps in a safe order, and running it again changes nothing.
- **Caption:** "an writes the whole run by hand once more, to know every step."
- **People:** linh (left, happy), an (right, `wave`, happy), `s` about 0.5.
- **Draw:** a numbered list on a board: "1 read the watermark", "2 go back 3 hours", "3 fetch changed bookings, then all ids", "4 no ids? stop", "5 upsert, mark deleted, save the watermark" with an envelope drawn around it, "one transaction", "6 close the connection". Beside or below it a terminal titled "day 1, 2, 3, and 3 again" with only output:

```
{'fetched': 500, 'total': 500, 'deleted': 0}
{'fetched': 68, 'total': 540, 'deleted': 0}
{'fetched': 56, 'total': 570, 'deleted': 3}
{'fetched': 7, 'total': 570, 'deleted': 3}
```

  Keep `upsert` with a grey note "= merge by key".
- **Accent:** violet behind the last output line. No blue.
- **Bubbles:**
  - linh: "how many bookings on the 12th?"
  - an: "30. it was loaded before you got up."

#### `4-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 4 in one place.
- **Caption:** same layout as 1-11, with "chapter 4".
- **People:** an (left, happy).
- **Draw:** five lines: "dlt makes the tables, you choose merge and the key"; "say which changes must stop the load"; "never hide an error from the scheduler"; "a green run still needs checks"; "backfill in windows that meet exactly".
- **Accent:** violet behind "never hide an error". No blue.
- **Bubbles:**
  - an (`think:true`): "tuan's old script can retire now."

### Epilogue

#### `5-01-which-tool.js`

- **Reader gets:** tools trade control for less work, but with every one of them the same decisions about your data stay yours.
- **Caption:** "the company wants more sources. linh asks which tool to buy."
- **People:** linh (left, happy), an (right, happy), tuan (far right, smaller, happy), `s` about 0.5.
- **Draw:** a scale from left "more control, more work" to right "less work, more cost" with four stops: "your own script", "a library (dlt)", "a platform you host", "a paid service". Under the scale a paper "still our job": "the key", "the cursor field", "deleted rows", "a new shape", "the checks".
- **Accent:** violet behind "still our job". No blue.
- **Bubbles:**
  - linh: "can we buy one and forget about it?"
  - an: "we can buy the work. not the decisions."
  - tuan (`think:true`): "i gave the job to the right person."

#### `5-02-the-end.js`

- **Reader gets:** the story is over, and the free course is where you build this pipeline yourself.
- **Caption:** "the end" by hand at about 130px, then "now build the pipeline yourself." at 56px.
- **People:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, all happy, an `wave`. Names under the feet.
- **Draw:** under the row, 50px: "the course: learn data ingestion". Then the address on its own line, 46px: `https://marklearndata.com/courses/#ingestion`. Then in grey, 38px: "9 stages, on your own computer. no account, no docker." and "you need some SQL, some python and a terminal."
- **Accent:** violet behind the address. No blue.
- **Bubbles:** none.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble, a card or a code window, bubbles overlapping
faces or each other, a tail pointing at the wrong person, labels on the wrong person, wrong or
inconsistent data. Compare every number and every line of code with this brief, character by
character. Count the violet swipes (one at most) and blue marks (one at most).
Re-render until clean (usually two passes).

## Build the PDF

Only after all 48 pages are done and checked, from the repo root:

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/pdf.mjs comics/ingestion/images pdfs/ingestion-comic.pdf
```
