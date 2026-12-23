# Comic brief: "data modeling, drawn"

A 48-page comic for the course "Data modeling". It is one comic in a series. The first one,
"the analytics stack, drawn", lives in `comics/analytics-stack/`. This one keeps its format, its
cast and its company.

The format is a picture-book comic: portrait pages, one panel per page, a big narration line at the
top, stick people talking in speech bubbles, lots of white space, one beat per page. The drawing
style is Mark's own (the `draw-like-me` kit): ink on white, rough.js, Architects Daughter
handwriting, a violet highlighter and one blue accent.

You do not need to read the course. Everything a page shows is in this file. Every query and every
number below was run on the course's data with DuckDB 2.0.1, the version the course uses. Copy them
exactly, do not improvise.

## Files

- Page scripts: `comics/data-modeling/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/data-modeling/src/2-07-fan-out.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
  Use exactly the file names in the page list.
- Each script writes `comics/data-modeling/images/<same name>.png`. The PDF binds the PNGs in
  file-name order, so `images/` must hold only pages.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/data-modeling/images/2-07-fan-out.png
// kit: tools/comic-kit.js
// Reader gets: <the sentence from the page list>
```

- Render only your own files, with Node 22 (the default `node` is 18, which Playwright refuses).
  Run this from the root of the learn-data worktree you were given:

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/data-modeling/src/2-*.js
```

  The npm packages are already installed in this worktree's `tools/`. Do not run npm again.
  Never run `tools/render.mjs` with no arguments: that re-renders every deck slide and every comic.

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is
  `comics/analytics-stack/images/0-02-cast.png`).

## Helpers

From `tools/render.mjs` (see `tools/README.md`): `rect ell line curve arrow highlight text
signature person lines cyl frame`, colours `INK GREY BLUE VIOLET`, canvas size `W H`.

- `frame(x,y,w,h,'editor',title)` draws a file window and returns the y where its content starts.
  Use it for SQL. `'browser'` draws a web page or a report, `'terminal'` a terminal.
- `lines(arr,x,y,size,lh)` prints several lines of code. Leading spaces are kept.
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
`render.mjs`, `comic-kit.js`, this brief, or another chapter's files. If you need a small helper
(a table drawer, for example), declare it inside your page with a name nobody else uses. Browser
globals clash too: never declare `top`, `window`, `document` or `location`.

## Page rules

1. 1500x2000. One beat per page. Most pages: a caption at the top (1 to 3 lines, size 60 to 70),
   a scene with one to three people, and one to three speech bubbles.
2. People only via `person()`. Typical scale `s` 0.6 to 0.85, ground line `gy` about 1550 to 1800.
   The figure's hair top is at `gy-790*s`; point bubble tails there. On pages with big tables or
   SQL, `s` 0.5 to 0.55 and `gy` about 1880 is fine.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case. SQL, table names, column names, data values and people or place
   names inside the data keep their real casing. Smallest text 38px. Captions 60 to 70px, bubbles 44
   to 52px, SQL and table cells 38 to 44px.
6. Real data on screens and papers. Rows, numbers and SQL must match this brief.
7. One violet `highlight()` per page at most, behind the data that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). Chapter
   openers already use the violet swipe inside `cChapter`, so add no other there.
8. No logos: write a tool name by hand in a rough box. No book text.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is exactly 11 pages: an opener page (`cChapter`, then a small doodle), 9 story pages,
    and a last page "what an learned" that recaps the chapter in 5 short lines.

Extra rules for this comic, because most pages show tables:

11. The handwriting font is not monospaced. Place each table column with its own `text()` call at a
    fixed x. Do not line columns up with spaces. Text left, numbers right (`anchor` `'end'`).
12. A table is a header row, a line under it, then the rows. Draw only the columns this brief names.
    When it says "more columns", end the row with a grey `...`.
13. Draw money with commas (`1,500,000`) in tables and captions. Draw keys and date keys without
    commas (`20200104`). Numbers inside SQL have no commas.
14. SQL is short on purpose. Keep the line breaks and capitals of this brief and never re-wrap a
    line. The longest line is 60 characters: at 40px that is about 1200px, so use a window about
    1320px wide. If a line still runs over, make the text 38px, not the line shorter.
15. Draw ticks, crosses and strike-throughs with `line`/`curve`. An empty cell shows the word `NULL`
    in grey, not a blank, unless the page says otherwise.
16. In JS strings, escape the inner quotes of SQL. SQL uses straight quotes. Bubbles and captions may
    use `\u2019`.
17. `an`, `tuan` and the others are lowercase in captions and bubbles. Never write "he" or "she" for
    an. For the others, use the name.
18. Do not name or draw any company, tool or repo that is not in this brief.
19. Do not borrow rows from the other comics. Some of them use other values for the same booking ids.

## Story

**When.** After the four chapters of the analytics stack comic, when the company has grown and hoa
and bao have joined. an has drawn a star on a whiteboard, so the words "grain" and "star" are not
new. But an has never built one in SQL, table by table. Now each question is answered straight from
copies of the app's tables, everybody writes the joins again, and the numbers do not match.

**What an does.** tuan gives an a small copy of the app's tables, so an can build the model on a
laptop and check every number by hand. The copy was taken at the end of 2020-06-30. The database is
DuckDB: a small database that runs on your own computer.

**The cast.** All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | In this comic |
| --- | --- | --- |
| an | analyst | The main character. Builds the model, one table at a time, and makes the mistakes first. |
| tuan | engineer | Built the app and knows its tables. The calm guide. Short, dry sentences. |
| linh | founder | Asks for revenue per city and other plain questions. Not technical. |
| hoa | marketing lead | Reports on room types and guests. Notices when an old report changes. |
| bao | sales lead | Wants prices, hosts and money. Notices when a total is too high. |

**The arc.** Each chapter stands alone, and each picks up where the last one ended.

1. *one row per what?* (course stages 0 to 2). linh wants revenue per city. The app's tables make that
   hard, so an learns to say what one row means and builds a first star: one fact, two dimensions.
2. *numbers you can trust* (stages 3 and 4). The star answers, but some bookings vanish and some money
   is counted twice. an adds keys, an unknown guest and a date table, and learns which joins and sums lie.
3. *when things change* (stages 5 and 6). The total is right, but a home changed its room type and
   an old report changed with it. an keeps history: rows with a start and an end.
4. *one model, many questions* (stages 7 to 9). The team now asks about months, steps, tickets and
   shared money. an adds new facts and bridges around the same dimensions, and learns to design first.

Epilogue: hoa has a total that is twice too big, and now an is the one who asks "one row per what?".

## Sample data

Rules that hold on every page:

- 400 bookings, copied at the end of 2020-06-30. Money is in Vietnamese dong (VND), whole numbers.
- The app's tables are written with `app.` in front (`app.bookings`). Tables that an builds have none.
- A fact table starts with `fct_`, a dimension with `dim_`.
- **Revenue** means finished stays only: `state = 'checked_out'`. All revenue together is 993,750,000.
- **Booked amount** means all 400 bookings in every state: 1,306,100,000. Do not mix the two.

### Block A: booking 44 in the app (the series' booking)

| table | row |
| --- | --- |
| `app.bookings` | id 44, user_id 5, listing_id 2, created_at 2020-01-04 10:30:00, check_in 2020-01-14, nights 1, platform web, state checked_out, amount_vnd 1,500,000 |
| `app.users` | id 5, full_name Jia Koh, country_code SG |
| `app.listings` | id 2, title Lake View Studio, city_id 1, room_type entire home |
| `app.cities` | id 1, city_name Hanoi, region North, country_code VN |
| `app.countries` | SG Singapore, VN Vietnam |

Listing 2 costs 1,400,000 a night today, but booking 44 paid 1,500,000. Both are right: the price was
1,500,000 until 2020-02-10. Do not "fix" it. Pages before chapter 3 leave the listing price out.

### Block B: the tables an builds, chapter by chapter

`fct_bookings` always has one row per booking (400 rows). Its columns improve as the story goes on:

| when | columns to draw | booking 44 |
| --- | --- | --- |
| chapter 1 | `booking_id`, `guest_id`, `listing_id`, `booked_on`, `state`, `amount_vnd` | 44, 5, 2, 2020-01-04, checked_out, 1,500,000 |
| chapter 2 | `booking_id`, `guest_key`, `listing_id`, `booked_date_key`, `check_in_date_key`, `amount_vnd` | 44, 55, 2, 20200104, 20200114, 1,500,000 |
| chapter 3 from page 3-07, and chapter 4 | `booking_id`, `guest_key`, `listing_key`, `booked_date_key`, `check_in_date_key`, `amount_vnd` | 44, 55, 2, 20200104, 20200114, 1,500,000 |

(In the last row `listing_key` is 2 by luck: it is the key of the first version of listing 2.)

| dimension | one row per | columns to draw |
| --- | --- | --- |
| `dim_listing` (chapters 1 and 2) | listing, 24 rows | `listing_id`, `title`, `room_type`, `city_name`, `region`, `country_name` |
| `dim_guest` (chapter 1) | guest, 80 rows | `guest_id`, `full_name`, `country_name` |
| `dim_guest` (from chapter 2) | guest, plus one unknown guest, 81 rows | `guest_key`, `guest_id`, `full_name`, `country_name` |
| `dim_date` (from chapter 2) | day of 2019 and 2020, 731 rows | `date_key`, `full_date`, `day_name`, `is_weekend` |
| `dim_listing_history` (from chapter 3) | version of a listing, 40 rows | `listing_key`, `listing_id`, `room_type`, `nightly_price_vnd`, `valid_from`, `valid_to`, `is_current` |

### Block C: listing 8, Train Street Flat, Hanoi (three versions)

| listing_key | room_type | nightly_price_vnd | valid_from | valid_to | is_current |
| --- | --- | --- | --- | --- | --- |
| 13 | private room | 600,000 | 2019-10-26 | 2020-02-01 | false |
| 14 | entire home | 700,000 | 2020-02-01 | 2020-05-20 | false |
| 15 | entire home | 900,000 | 2020-05-20 | 9999-12-31 | true |

Three bookings of listing 8:

| booking | booked on | nights | amount_vnd | right version |
| --- | --- | --- | --- | --- |
| 43 | 2020-01-04 | 5 | 3,000,000 | key 13, 600,000 a night |
| 87 | 2020-02-01 (the day it changed) | 2 | 1,400,000 | key 14, 700,000 a night |
| 328 | 2020-05-22 | 3 | 2,700,000 | key 15, 900,000 a night |

### Block D: the SQL, by page

#### Q-1-05a (rows come back: the claim is false)

```sql
SELECT listing_id, count(*) AS row_count
FROM app.listing_hosts
GROUP BY listing_id
HAVING count(*) > 1
ORDER BY listing_id;
```

Result, `listing_id` and `row_count`: 4 2, 9 2, 14 3, 17 2, 20 2.

#### Q-1-05b (no rows: the claim holds)

```sql
SELECT listing_id, host_id, count(*) AS row_count
FROM app.listing_hosts
GROUP BY listing_id, host_id
HAVING count(*) > 1;
```

Result: 0 rows.

#### Q-1-08

```sql
SELECT l.city_name, sum(f.amount_vnd) AS revenue_vnd
FROM fct_bookings f
JOIN dim_listing l USING (listing_id)
WHERE f.state = 'checked_out'
  AND l.room_type = 'entire home'
GROUP BY l.city_name;
```

The page shows the query only, no result.

#### Q-1-10

```sql
SELECT l.city_name, l.country_name,
       sum(f.amount_vnd) AS revenue_vnd
FROM fct_bookings f
JOIN dim_listing l USING (listing_id)
WHERE f.state = 'checked_out'
GROUP BY l.city_name, l.country_name
ORDER BY revenue_vnd DESC;
```

| city_name | country_name | revenue_vnd |
| --- | --- | --- |
| Hanoi | Vietnam | 287,300,000 |
| Hoi An | Vietnam | 235,250,000 |
| Ho Chi Minh City | Vietnam | 156,250,000 |
| Da Lat | Vietnam | 144,750,000 |
| Da Nang | Vietnam | 144,550,000 |
| Singapore | Singapore | 25,650,000 |

#### Q-2-03

```sql
SELECT count(*) AS bookings, sum(b.amount_vnd) AS total_vnd
FROM app.bookings b
JOIN app.users u ON u.id = b.user_id;
```

Result: 376 bookings, 1,224,550,000. The app has 400 bookings, 1,306,100,000. Missing: 24 bookings,
81,550,000. 9 of them have no `user_id` and 15 belong to deleted accounts (users 81 to 83).

#### Q-2-04

```sql
SELECT b.id AS booking_id,
       coalesce(g.guest_key, -1) AS guest_key
FROM app.bookings b
LEFT JOIN dim_guest g ON g.guest_id = b.user_id
WHERE b.id IN (19, 35, 44)
ORDER BY b.id;
```

Result, `booking_id` and `guest_key`: 19 -1, 35 -1, 44 55.

#### Q-2-06

```sql
SELECT f.booking_id,
       booked.day_name   AS booked_day,
       check_in.day_name AS check_in_day
FROM fct_bookings f
JOIN dim_date AS booked
  ON booked.date_key = f.booked_date_key
JOIN dim_date AS check_in
  ON check_in.date_key = f.check_in_date_key
WHERE f.booking_id = 44;
```

Result: 44, Saturday, Tuesday.

#### Q-2-07

```sql
SELECT b.id, b.amount_vnd, p.kind, p.amount_vnd AS paid_vnd
FROM app.bookings b
JOIN app.payments p ON p.booking_id = b.id
WHERE b.id = 2;
```

| id | amount_vnd | kind | paid_vnd |
| --- | --- | --- | --- |
| 2 | 3,000,000 | deposit | 900,000 |
| 2 | 3,000,000 | balance | 2,100,000 |

#### Q-2-08

```sql
WITH paid AS (
  SELECT booking_id, sum(amount_vnd) AS paid_vnd
  FROM app.payments
  GROUP BY booking_id
)
SELECT b.id, b.amount_vnd, paid.paid_vnd
FROM app.bookings b
LEFT JOIN paid ON paid.booking_id = b.id
WHERE b.id = 2;
```

Result: 2, 3,000,000, 3,000,000 (one row).

#### Q-2-10

```sql
SELECT count(DISTINCT f.guest_key) AS guests
FROM fct_bookings f
JOIN dim_date d ON d.date_key = f.booked_date_key
WHERE d.year = 2020 AND d.month <= 3
  AND f.guest_key <> -1;
```

Result: 60. The same count for each month: January 29, February 33, March 47.

#### Q-3-05a (both ends included: two rows)

```sql
SELECT listing_key, nightly_price_vnd
FROM dim_listing_history
WHERE listing_id = 8
  AND DATE '2020-02-01' BETWEEN valid_from AND valid_to;
```

Result: 13 600,000 and 14 700,000.

#### Q-3-05b (the end left out: one row)

```sql
SELECT listing_key, nightly_price_vnd
FROM dim_listing_history
WHERE listing_id = 8
  AND DATE '2020-02-01' >= valid_from
  AND DATE '2020-02-01' <  valid_to;
```

Result: 14 700,000.

#### Q-3-06

```sql
SELECT changed_on AS valid_from,
       lead(changed_on, 1, DATE '9999-12-31')
         OVER (PARTITION BY listing_id
               ORDER BY changed_on) AS valid_to
FROM app.listing_changes
WHERE listing_id = 8
ORDER BY valid_from;
```

Result: 2019-10-26 2020-02-01, 2020-02-01 2020-05-20, 2020-05-20 9999-12-31.

#### Q-3-07

```sql
SELECT b.id AS booking_id, h.listing_key
FROM app.bookings b
JOIN dim_listing_history h
  ON  h.listing_id = b.listing_id
  AND b.created_at::DATE >= h.valid_from
  AND b.created_at::DATE <  h.valid_to
WHERE b.id IN (43, 87, 328)
ORDER BY b.id;
```

Result: 43 13, 87 14, 328 15.

#### Q-3-10 (run before the load, after it, and after a second run)

```sql
SELECT count(*) AS n_rows,
       count(*) FILTER (WHERE is_current) AS n_current
FROM dim_listing_history;
```

Before: 40 rows, 24 current. After the load: 44 rows, 25 current. After running it again: 44 and 25.

### Block E: the export of 2020-07-01 (pages 3-09 and 3-10 only)

`app.listings_20200701` is the app's listing table one day later. Three listings changed (3, 9 and 15)
and one is new (25). Garden House, listing 3 in Da Lat, goes from 1,150,000 to 1,250,000:

| step | listing_key | nightly_price_vnd | valid_from | valid_to | is_current |
| --- | --- | --- | --- | --- | --- |
| before | 6 | 1,150,000 | 2020-04-15 | 9999-12-31 | true |
| 1 close | 6 | 1,150,000 | 2020-04-15 | 2020-07-01 | false |
| 2 insert | 41 | 1,250,000 | 2020-07-01 | 9999-12-31 | true |

Listing 3 has two older versions (keys 4 and 5). Leave them out and write "older versions not shown".

Every number in chapter 4 is still from the copy of 2020-06-30. Do not use listing 25 there.

### Block F: `fct_listing_month`, one row per listing and month

Each cell is `nights_booked` / `reviews_to_date`:

| listing | January 2020 | February 2020 | March 2020 |
| --- | --- | --- | --- |
| 8, Train Street Flat | 18 / 2 | 6 / 5 | 17 / 11 |
| 12 | 2 / 1 | 5 / 3 | 0 / 3 |
| 23, Hidden Alley | 0 / 0 | 0 / 0 | 0 / 0 |

`nights_booked` counts nights that were not cancelled. `reviews_to_date` counts all reviews so far.

### Block G: `fct_booking_lifecycle`, one row per booking

| booking_id | booked_on | confirmed_on | checked_in_on | checked_out_on | cancelled_on |
| --- | --- | --- | --- | --- | --- |
| 44 | 2020-01-04 | 2020-01-04 | 2020-01-14 | 2020-01-15 | NULL |
| 45 | 2020-01-08 | NULL | NULL | NULL | 2020-01-09 |

### Block H: June 2020, bookings and tickets per city

| city_name | bookings | tickets |
| --- | --- | --- |
| Da Lat | 12 | 2 |
| Da Nang | 6 | 1 |
| Hanoi | 16 | 1 |
| Ho Chi Minh City | 6 | 4 |
| Hoi An | 14 | 2 |
| Singapore | 0 | 2 |

### Block I: booking 118 at listing 14, Sunrise Suite, Da Nang

6 nights, `amount_vnd` 11,700,000, checked out. The listing has four amenities: air conditioning,
pool, washer, wifi. It has three hosts:

| host_name | weight | share_vnd |
| --- | --- | --- |
| Quang Bui | 0.5 | 5,850,000 |
| Nga Ho | 0.3 | 3,510,000 |
| Duc Mai | 0.2 | 2,340,000 |

The shares add up to 11,700,000. A sum over the four amenity rows says 46,800,000.

## Page list

48 pages: 2 front, 4 x 11 chapter pages, 2 epilogue. "Accent" says where the one violet swipe and
the optional blue mark go. In "Bubbles", the name before the colon is the speaker, not part of the text.

### Front matter

#### `0-01-cover.js`

- **Reader gets:** this is a comic about turning messy app tables into one clear picture: a star.
- **Caption:** no `cCaption`. Title by hand, about 120px: "data modeling," and "drawn". Under it in grey: "a comic in four chapters".
- **People:** an (label "an"), pose `point` at the star, mood happy.
- **Draw:** a star of four rough table boxes: `fct_bookings` in the middle, `dim_guest`, `dim_listing` and `dim_date` around it, one line from each to the middle. Behind it in grey, a loose pile of small table boxes with crossed lines: `bookings`, `users`, `listings`, `cities`, `countries`.
- **Accent:** violet behind `fct_bookings`. No blue.
- **Bubbles:** none.

#### `0-02-cast.js`

- **Reader gets:** who is in the story, and what the four chapters teach.
- **Caption:** "the same homestay booking app in hanoi. now everyone wants numbers."
- **People:** an, tuan, linh, hoa, bao in one row, `s` about 0.55, x at 170, 460, 750, 1040, 1330. Under each: name, role in grey, and one grey line (38px): an / analyst / "builds the tables"; tuan / engineer / "built the app"; linh / founder / "asks questions"; hoa / marketing lead / "reports on guests"; bao / sales lead / "follows the money".
- **Draw:** below the row, a contents box with four lines: "1  one row per what?", "2  numbers you can trust", "3  when things change", "4  one model, many questions".
- **Accent:** violet behind the contents line of chapter 1. No blue.
- **Bubbles:**
  - an: "i drew a star on the whiteboard once. now i have to build it."
  - tuan: "start with a small copy. 400 bookings."

### Chapter 1: one row per what? (stages 0 to 2)

#### `1-01-opener.js`

- **Reader gets:** chapter 1 is about saying what one row means, and building a first star from the app's tables.
- **Caption:** `cChapter('chapter 1', 'one row per what?', 'an turns the app\u2019s tables into a first star')`.
- **People:** none.
- **Draw:** one table with a header and four empty rows. One row is circled, and a line leads from it to a big hand-drawn question mark.
- **Accent:** no extra violet. The circle may be blue.
- **Bubbles:** none.

#### `1-02-three-joins.js`

- **Reader gets:** a simple question about cities needs three joins in the app's tables, and everybody writes those joins again.
- **Caption:** "linh asks a simple question. the answer is spread over four tables."
- **People:** linh (left, happy), an (right, `think`, unsure).
- **Draw:** four table boxes in a chain, left to right, one arrow between each: `app.bookings` (`listing_id`, `amount_vnd`), `app.listings` (`city_id`), `app.cities` (`city_name`, `country_code`), `app.countries` (`country_name`). Label the arrows "join 1", "join 2", "join 3". Grey note under the chain: "good for the app: each fact is stored once".
- **Accent:** violet behind `amount_vnd`. A blue circle around `country_name`, the far end.
- **Bubbles:**
  - linh: "revenue per city, please. with the country name."
  - an: "three joins. and everyone writes them again, each in their own way."

#### `1-03-a-copy-for-questions.js`

- **Reader gets:** a dimensional model is a second copy of the app's data, arranged so that questions are short to write and hard to get wrong.
- **Caption:** "so an builds a second copy, made for questions."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** four rough boxes from left to right with arrows: a cylinder "app database", a small box "copy the tables", a big box "the model" with two smaller boxes in it, "facts: what happened" and "dimensions: who, what, where, when", and a browser window "reports". Under "the model" a rough label box: "SQL, in duckdb". Grey note under it: "duckdb: a small database that runs on your own computer".
- **Accent:** violet behind "the model". No blue.
- **Bubbles:**
  - tuan: "you leave my app tables alone?"
  - an: "i only read a copy. the app keeps its own tables."

#### `1-04-the-grain.js`

- **Reader gets:** the grain of a table is what one row stands for, and you say it as "one row per ...".
- **Caption:** "before an uses a table, there is one question to ask."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** three small tables, one above the other, one row circled in each, and a sentence beside each circle. `app.bookings` (`id`, `user_id`, `listing_id`): rows 43 12 8, 44 5 2, 45 9 8, circle 44: "one row per booking". `app.listing_hosts` (`listing_id`, `host_id`, `share_pct`): rows 3 3 100, 4 2 60, 4 5 40, circle the second: "one row per listing and host". `app.listing_changes` (`listing_id`, `changed_on`, `nightly_price_vnd`): rows 8 2019-10-26 600,000, 8 2020-02-01 700,000, 8 2020-05-20 900,000, circle the second: "one row per change to a listing".
- **Accent:** violet behind "one row per listing and host". No blue.
- **Bubbles:**
  - tuan: "one row per what?"
  - an: "if i can\u2019t finish that sentence, i\u2019m not ready to use the table."

#### `1-05-prove-it.js`

- **Reader gets:** to test a claimed grain, group by its columns and keep the groups with more than one row; no rows back means the claim holds.
- **Caption:** "a grain is a claim. an can test it with one query."
- **People:** an (`point` at the second window, happy).
- **Draw:** two SQL windows, one above the other. Top: title "claim: one row per listing", Q-1-05a, and beside it its five result rows, with a hand-drawn cross. Bottom: title "claim: one row per listing and host", Q-1-05b, and beside it an empty result box "0 rows", with a hand-drawn tick.
- **Accent:** violet behind "0 rows". A blue circle around the result row `4  2`.
- **Bubbles:**
  - an: "listing 4 has two hosts. so one row is not one listing."

#### `1-06-coarser-and-finer.js`

- **Reader gets:** you can add rows up to a coarser grain or split them to a finer one, but you cannot get lost detail back from a total.
- **Caption:** "you can change the grain. up is easy. down needs a rule."
- **People:** an (happy).
- **Draw:** three levels. Middle, one row: "booking 43: 5 nights, 3,000,000", label "one row per booking". Arrow up to a smaller box: "listing 8: 36 bookings, 76,100,000", label "one row per listing, coarser: GROUP BY". Grey note there: "all states". Arrow down to five rows: 2020-01-13, 2020-01-14, 2020-01-15, 2020-01-16, 2020-01-17, each 600,000, label "one row per night, finer: split the amount". Beside the five rows a bracket "still 3,000,000".
- **Accent:** violet behind "still 3,000,000". No blue.
- **Bubbles:**
  - an: "from the total alone, i can never get the single bookings back."

#### `1-07-facts-and-dimensions.js`

- **Reader gets:** a fact table holds what happened with its numbers, and a dimension holds who, what and where.
- **Caption:** "an sorts booking 44 into two kinds of table."
- **People:** tuan (left, happy), an (right, happy).
- **Draw:** top, the fact, a wide table titled `fct_bookings`, grey "one row per booking", with the chapter 1 columns and values of block B. Below it two dimension tables: `dim_guest`, grey "one row per guest": 5, Jia Koh, Singapore; `dim_listing`, grey "one row per listing": 2, Lake View Studio, Hanoi, more columns. Lines from `guest_id` and `listing_id` in the fact to the two dimensions. Side labels: "fact: it happened" and "dimension: it describes".
- **Accent:** violet behind `1,500,000`. No blue.
- **Bubbles:**
  - tuan: "a booking happens. a guest just is."
  - an: "events go in the middle. descriptions go around them."

#### `1-08-three-roles.js`

- **Reader gets:** in a question, the thing you sum is a measure, the words after "by" and "for" are attributes, and keys connect the tables.
- **Caption:** "every question already tells you which columns you need."
- **People:** hoa (left, happy), an (right, `point`, happy).
- **Draw:** the question in big letters in the upper part: "revenue by city for entire homes". Three lines go down from "revenue", "city" and "entire homes" to the SQL window with Q-1-08, ending at `sum(f.amount_vnd)`, `l.city_name` in `GROUP BY`, and `l.room_type = 'entire home'`. Labels on the lines: "measure: you add it up", "attribute: you group by it", "attribute: you filter on it". A fourth label at `USING (listing_id)`: "key: it joins". Grey note at the bottom: "a nightly price is a number too, but it describes a home. do not add prices up."
- **Accent:** violet behind `sum(f.amount_vnd)`. No blue.
- **Bubbles:**
  - hoa: "that is just how i ask."
  - an: "good. your sentence is already half of the query."

#### `1-09-flatten.js`

- **Reader gets:** a dimension copies the city, region and country onto the listing's own row, so one join finds everything.
- **Caption:** "the app keeps the city two tables away. an copies it onto the row."
- **People:** tuan (left, unsure), an (right, happy).
- **Draw:** top, three small app rows with arrows between them: `app.listings` 2, Lake View Studio, city_id 1; `app.cities` 1, Hanoi, North, VN; `app.countries` VN, Vietnam. A big arrow down, labelled "flatten". Below, one wide row titled `dim_listing`, grey "one row per listing, 24 rows": listing_id 2, title Lake View Studio, city_name Hanoi, region North, country_name Vietnam.
- **Accent:** violet behind `Hanoi`, `North`, `Vietnam` in the wide row. The big arrow is blue.
- **Bubbles:**
  - tuan: "you wrote Vietnam 22 times."
  - an: "nobody edits this table by hand. a rebuild sets every copy."

#### `1-10-the-star-answers.js`

- **Reader gets:** in a star, one fact joins straight to its dimensions, so the question that needed three joins now needs one.
- **Caption:** "linh\u2019s question again. this time it needs one join."
- **People:** linh (left, happy), an (right, `wave`, happy).
- **Draw:** SQL window with Q-1-10, then its six result rows. Beside the result, small: `fct_bookings` in the middle, with `dim_listing` and `dim_guest` joined to it. Grey note under the result: "finished stays only. together 993,750,000 VND."
- **Accent:** violet behind the row `Hanoi`. A blue circle around the `JOIN` line.
- **Bubbles:**
  - linh: "hanoi first. so this is a star?"
  - an: "one fact in the middle. every dimension one join away."

#### `1-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 1 in one place.
- **Caption:** small grey "chapter 1", then "what an learned" at about 90px, as in the first comic.
- **People:** an (left, happy).
- **Draw:** five lines, 50px, each with a rough bullet: "a model is a second copy, made for questions"; "grain: say one row per what, then test it"; "a fact is what happened, a dimension describes it"; "measures add up, attributes group, keys join"; "a star: one fact, every dimension one join away".
- **Accent:** violet behind "one row per what". No blue.
- **Bubbles:**
  - an (`think:true`): "it answers. but are the numbers right?"

### Chapter 2: numbers you can trust (stages 3 and 4)

#### `2-01-opener.js`

- **Reader gets:** chapter 2 is about bookings that vanish and money that is counted twice, and how to stop both.
- **Caption:** `cChapter('chapter 2', 'numbers you can trust', 'some bookings vanish, some are counted twice')`.
- **People:** none.
- **Draw:** a rough weighing scale. Left pan: a paper "app: 400 bookings". Right pan, hanging higher: a paper "report: ?".
- **Accent:** no extra violet. The `?` may be blue.
- **Bubbles:** none.

#### `2-02-a-key-of-our-own.js`

- **Reader gets:** a surrogate key is a number your model makes up, so each row of a dimension has its own key that does not depend on the app.
- **Caption:** "until now an used the app\u2019s ids. now each guest gets a key of our own."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** table `dim_guest` with `guest_key`, `guest_id`, `full_name`, `country_name`: 1 10 Seoyeon Kim South Korea; 2 11 Khoa Nguyen Vietnam; 3 12 Seoyeon Kim South Korea; a grey `...` row; 55 5 Jia Koh Singapore. Labels: over `guest_key` "ours: a surrogate key", over `guest_id` "the app\u2019s: a natural key". Below in an editor window, one line: `row_number() OVER (ORDER BY u.email) AS guest_key`. Grey note: "numbered by email, so key and id differ".
- **Accent:** violet behind the `guest_key` column. No blue.
- **Bubbles:**
  - tuan: "my ids were not good enough?"
  - an: "two systems can use the same id for different people. ours never clash."

#### `2-03-24-bookings-vanish.js`

- **Reader gets:** an inner join silently drops every booking that has no matching guest, and no error tells you.
- **Caption:** "bao adds up the bookings with their guests. the total is too low."
- **People:** bao (left, unsure), an (right, `think`, unsure).
- **Draw:** SQL window with Q-2-03. Under it two big result cards: "the app: 400 bookings, 1,306,100,000" and "after the join: 376 bookings, 1,224,550,000". Between them, falling through a gap, a few small booking cards and the label "24 bookings, 81,550,000 VND". Grey note: "9 have no user, 15 have a deleted account".
- **Accent:** violet behind "24 bookings". A blue circle around `JOIN app.users`.
- **Bubbles:**
  - bao: "where did 24 bookings go?"
  - an: "their guest is not in the users table. the join dropped them."

#### `2-04-the-unknown-guest.js`

- **Reader gets:** an extra row with key -1, "Unknown", gives every booking a guest to point at, so no join drops it.
- **Caption:** "an adds one more guest: the one we do not know."
- **People:** an (happy).
- **Draw:** left, three booking cards: "booking 44, user 5", "booking 35, user NULL", "booking 19, user 81 (deleted)". Right, `dim_guest` with two rows: 55 Jia Koh Singapore; -1 Unknown Unknown. Arrows: 44 to 55; 35 and 19 to -1. Below, SQL window with Q-2-04. Grey note: "now an inner join keeps all 400 bookings: 1,306,100,000".
- **Accent:** violet behind the `-1  Unknown` row. A blue circle around `coalesce(g.guest_key, -1)`.
- **Bubbles:**
  - an: "a booking may have no guest. it never has no row."

#### `2-05-one-row-per-day.js`

- **Reader gets:** a date dimension has one row for every day, so "weekend" is defined once and days with no bookings still show up.
- **Caption:** "bao asks about weekends. an builds a table of days."
- **People:** bao (left, happy), an (right, happy).
- **Draw:** table `dim_date`, grey "one row per day, 731 rows for 2019 and 2020", with `date_key`, `full_date`, `day_name`, `is_weekend`: 20200103 2020-01-03 Friday false; 20200104 2020-01-04 Saturday true; 20200105 2020-01-05 Sunday true; 20200106 2020-01-06 Monday false. To the right, a last grey column "bookings made": 0, 2, 0, 0, with the note "a quiet day still has a row". Below: `isodow(full_date) IN (6, 7) AS is_weekend`, grey note "isodow: Monday is 1, Sunday is 7".
- **Accent:** violet behind the two `true` rows. No blue.
- **Bubbles:**
  - bao: "is friday a weekend?"
  - an: "we decide once, in here. then every report agrees."

#### `2-06-one-table-two-roles.js`

- **Reader gets:** one date table can play two roles: join it once for the booking day and once more for the check-in day.
- **Caption:** "booking 44 has two dates. there is still only one date table."
- **People:** an (happy).
- **Draw:** top, the `fct_bookings` row: booking_id 44, booked_date_key 20200104, check_in_date_key 20200114. Two arrows go to one `dim_date` table with two rows: 20200104 Saturday, 20200114 Tuesday. Label the arrows `booked` and `check_in`. Below, SQL window with Q-2-06 and its result row: 44, Saturday, Tuesday.
- **Accent:** violet behind `Saturday` in the result. The `check_in` arrow is blue.
- **Bubbles:**
  - an: "booked on a weekend, sleeps on a weekday. same booking, two answers."

#### `2-07-fan-out.js`

- **Reader gets:** when the table you join to has several rows per booking, the booking repeats and its amount is counted again: this is fan-out.
- **Caption:** "bao joins bookings to payments. now the total is too high."
- **People:** bao (left, happy), an (right, unsure).
- **Draw:** left, one booking card: "booking 2: 3,000,000". Two lines go to two payment cards: "deposit 900,000" and "balance 2,100,000". Below, SQL window with Q-2-07 and its two result rows. Under the `amount_vnd` column a sum line: "6,000,000", crossed out, with "3,000,000" next to it. Grey note: "all bookings: 400 rows become 563. no error."
- **Accent:** violet behind the two `3,000,000` cells. No blue.
- **Bubbles:**
  - bao: "great month!"
  - an: "one booking, two payments. the join wrote its price twice."

#### `2-08-add-up-first.js`

- **Reader gets:** to join safely, first bring the second table to the same grain, one row per booking, and only then join.
- **Caption:** "the fix: add up the payments first. join after that."
- **People:** tuan (left, happy), an (right, happy).
- **Draw:** three numbered steps, left to right. "1 payments": two rows for booking 2: 900,000 and 2,100,000. "2 add up": one row: 2, 3,000,000, label "one row per booking". "3 join": one row: 2, 3,000,000, 3,000,000, with a tick. Below, SQL window with Q-2-08. Label at `GROUP BY booking_id`: "same grain as the bookings". Label at `LEFT JOIN`: "keeps bookings with no payment".
- **Accent:** violet behind `GROUP BY booking_id`. No blue.
- **Bubbles:**
  - tuan: "count the rows before and after a join."
  - an: "400 before, 400 after. now i believe it."

#### `2-09-average-of-averages.js`

- **Reader gets:** never average a rate; add up the money, add up the nights, and divide at the end.
- **Caption:** "bao wants the price of a night. the easy way is wrong."
- **People:** bao (left, unsure), an (right, happy).
- **Draw:** two stays as bars, one block per night. Booking 109: one block, "1 night, 1,950,000 a night". Booking 55: four blocks, "4 nights, 450,000 a night". Below, two sums. "average of the two rates: 1,200,000", crossed out. "all the money / all the nights = 3,750,000 / 5 = 750,000", with a tick. At the bottom, SQL: `sum(amount_vnd) / sum(nights)`.
- **Accent:** violet behind `750,000`. No blue.
- **Bubbles:**
  - bao: "i just used avg."
  - an: "then one short stay weighs as much as four nights."

#### `2-10-the-same-guest-twice.js`

- **Reader gets:** counts of different guests do not add up across months, because a guest who comes back is counted again each month.
- **Caption:** "hoa adds up the guests of three months. some of them came back."
- **People:** hoa (left, unsure), an (right, happy).
- **Draw:** three circles that overlap: "january 29", "february 33", "march 47". Under them, "29 + 33 + 47 = 109", crossed out, and "different guests in the quarter: 60", with a tick. Below, SQL window with Q-2-10. Grey note: "guests who made a booking. -1 is left out."
- **Accent:** violet behind `60`. A blue circle around `count(DISTINCT f.guest_key)`.
- **Bubbles:**
  - hoa: "109 guests this quarter?"
  - an: "60. for a new period, count again from the fact."

#### `2-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 2 in one place.
- **Caption:** same layout as 1-11, with "chapter 2".
- **People:** an (left, happy).
- **Draw:** five lines: "each dimension row gets a key of our own"; "no match? point at -1, unknown"; "one date table, one row per day, many roles"; "count rows before and after every join"; "add up first, then join. divide last."
- **Accent:** violet behind "before and after". No blue.
- **Bubbles:**
  - an (`think:true`): "the total holds. until a home changes."

### Chapter 3: when things change (stages 5 and 6)

#### `3-01-opener.js`

- **Reader gets:** chapter 3 is about homes that change over time, and tables that remember what was true before.
- **Caption:** `cChapter('chapter 3', 'when things change', 'an teaches the tables to remember')`.
- **People:** none.
- **Draw:** a front door with a sign on two nails. The sign "private room" is crossed out, and under it hangs a newer sign, "entire home".
- **Accent:** no extra violet. The strike-through may be blue.
- **Bubbles:** none.

#### `3-02-the-report-changed.js`

- **Reader gets:** when a home changes, an old booking joined to today's listing is reported as something it was not.
- **Caption:** "hoa opens january again. an old booking has moved."
- **People:** hoa (left, unsure), an (right, `think`, unsure).
- **Draw:** two report windows (`frame` `'browser'`), side by side. Left, "seen in january": "booking 43, Train Street Flat, private room, 3,000,000". Right, "seen today": "booking 43, Train Street Flat, entire home, 3,000,000". Below, a small table `app.listing_changes` for listing 8: 2019-10-26 private room 600,000; 2020-02-01 entire home 700,000; 2020-05-20 entire home 900,000.
- **Accent:** violet behind "entire home" in the right window. A blue circle around `2020-02-01`.
- **Bubbles:**
  - hoa: "this booking was a private room. who changed my report?"
  - an: "nobody. the home changed in february."

#### `3-03-overwrite.js`

- **Reader gets:** type 1 writes the new value over the old one, which is right for a mistake and wrong for a real change.
- **Caption:** "first answer: write over the old value. this is called type 1."
- **People:** tuan (left, neutral), an (right, unsure).
- **Draw:** a table with one row, grey "one row per listing": 8, Train Street Flat, and in the room_type cell "private room" struck through with "entire home" written over it. Under it two cards. "good for a mistake": `Hanio` struck through, `Hanoi`, tick. "bad for a real change": "january now says entire home", cross.
- **Accent:** violet behind the new "entire home". No blue.
- **Bubbles:**
  - tuan: "the app does the same. the old value is gone."
  - an: "fine for a typo. not for a home that really changed."

#### `3-04-add-a-row.js`

- **Reader gets:** type 2 keeps the old row, gives it an end date, and adds a new row, so one listing has one row per version.
- **Caption:** "second answer: keep the old row and add a new one. type 2."
- **People:** an (`point` at the table, happy).
- **Draw:** the table `dim_listing_history`, grey "one row per listing and version", with all of block C: `listing_key`, `room_type`, `nightly_price_vnd`, `valid_from`, `valid_to`, `is_current`. Over it "listing 8, Train Street Flat". Labels: at `listing_key` "a new key for each version", at 9999-12-31 "no end yet".
- **Accent:** violet behind the `valid_from` and `valid_to` columns. No blue.
- **Bubbles:**
  - an: "three rows, one home. the past stays where it was."

#### `3-05-the-day-it-changed.js`

- **Reader gets:** a version is valid from its first day up to, but not including, its last day, so every day belongs to exactly one version.
- **Caption:** "one version ends on february 1. the next one starts that same day."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** a timeline with two bars that meet at 2020-02-01. The first, "key 13, 600,000", ends in an open dot. The second, "key 14, 700,000", starts with a filled dot. Below, two SQL windows with results. Left or top: Q-3-05a, two rows, cross, label "BETWEEN counts both ends: 2 rows". Right or bottom: Q-3-05b, one row, tick, label "end left out: 1 row".
- **Accent:** violet behind `<  valid_to`. A blue circle around the point where the bars meet.
- **Bubbles:**
  - tuan: "two rows means that day\u2019s money counts twice."
  - an: "so the last day is out. the next version has it."

#### `3-06-build-the-history.js`

- **Reader gets:** a change log has only start dates, and `lead` looks at the next row to find where each version ends.
- **Caption:** "tuan has a log of changes. it says when things started, not when they ended."
- **People:** tuan (left, happy), an (right, happy).
- **Draw:** left, `app.listing_changes` for listing 8, one column `changed_on`: 2019-10-26, 2020-02-01, 2020-05-20. Right, two columns `valid_from` and `valid_to` with the result of Q-3-06. Curved arrows go from each `changed_on` to the `valid_to` of the row above it. The last `valid_to` is 9999-12-31, label "no next row". Below, SQL window with Q-3-06.
- **Accent:** violet behind the `lead(...)` line. One curved arrow is blue.
- **Bubbles:**
  - tuan: "i only wrote down the starts."
  - an: "the next start is this one\u2019s end."

#### `3-07-the-right-version.js`

- **Reader gets:** a point-in-time join gives each booking the version that was valid on the day it was booked, and you store that key in the fact.
- **Caption:** "each booking now looks for the version of its own day."
- **People:** an (happy).
- **Draw:** a timeline of listing 8 with its three bars (key 13 at 600,000, key 14 at 700,000, key 15 at 900,000) and the dates under them. Three pins on it: booking 43 at 2020-01-04, booking 87 exactly on 2020-02-01, booking 328 at 2020-05-22. Beside or under the pins the proof: "5 x 600,000 = 3,000,000", "2 x 700,000 = 1,400,000", "3 x 900,000 = 2,700,000". Below, SQL window with Q-3-07. Grey note: "do it once while loading. fct_bookings keeps the listing_key."
- **Accent:** violet behind the bar of key 14. The pin of booking 87 is blue.
- **Bubbles:**
  - an: "nights times that day\u2019s price gives the exact amount. it fits."

#### `3-08-as-it-was-as-it-is.js`

- **Reader gets:** "as booked" and "as it is today" are two honest reports of the same money, so say which one you show.
- **Caption:** "hoa\u2019s old report is back. and there is a second one."
- **People:** hoa (left, happy), an (right, happy).
- **Draw:** one table with three columns: room type, "when booked", "now". Rows: entire home 513,450,000 544,600,000; private room 352,750,000 324,600,000; shared room 127,550,000 124,550,000; total 993,750,000 993,750,000. Under the columns, small path notes: "join on listing_key" and "then to the current row of the same listing". Grey note: "finished stays only".
- **Accent:** violet behind the total row. No blue.
- **Bubbles:**
  - hoa: "which one is true?"
  - an: "both. write in the title which one it is."

#### `3-09-close-then-insert.js`

- **Reader gets:** a daily load of new versions takes two steps: close the row that changed, then insert the new row.
- **Caption:** "july 1. a new export arrives, and a home in da lat has a new price."
- **People:** tuan (left, happy), an (right, happy).
- **Draw:** a paper "app.listings_20200701: listing 3, Garden House, 1,250,000". Under it three stacked mini tables from block E, with `listing_key`, `nightly_price_vnd`, `valid_from`, `valid_to`, `is_current`. "before": key 6, open. "1 close (UPDATE)": key 6, valid_to 2020-07-01, false. "2 insert (INSERT)": key 6 closed, and key 41, 1,250,000, open. Grey notes: "older versions not shown", "insert first? then the new row is skipped".
- **Accent:** violet behind the row of key 41. A blue circle around `2020-07-01` in step 1.
- **Bubbles:**
  - tuan: "the app forgets the old price tonight."
  - an: "we don\u2019t. close the old row, then open a new one."

#### `3-10-check-the-history.js`

- **Reader gets:** a good load can run twice without harm, and a good history has no overlap, no gap and one current row per listing.
- **Caption:** "an runs the load a second time, on purpose."
- **People:** tuan (left, neutral), an (right, `wave`, happy).
- **Draw:** top, a table with three rows: "before the load" 40 rows, 24 current; "after the load" 44 rows, 25 current; "after a second run" 44 rows, 25 current. Below, three small timelines titled "broken on purpose", each with two bars and a cross: "overlap" (bars 2020-01-01 to 2020-02-10, and 2020-02-05 to 9999-12-31); "gap" (2020-01-01 to 2020-03-01, and 2020-03-15 to 9999-12-31); "two current rows" (2020-01-01 to 9999-12-31, and 2020-04-01 to 9999-12-31).
- **Accent:** violet behind the row "after a second run". No blue.
- **Bubbles:**
  - tuan: "and if the job fails halfway?"
  - an: "run it again. it adds nothing twice."

#### `3-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 3 in one place.
- **Caption:** same layout as 1-11, with "chapter 3".
- **People:** an (left, happy).
- **Draw:** five lines: "type 1 overwrites: good for mistakes"; "type 2 adds a row: good for real changes"; "the start day counts, the end day does not"; "join each booking to the version of its day"; "load: close, insert, check, and run it twice".
- **Accent:** violet behind "the version of its day". No blue.
- **Bubbles:**
  - an (`think:true`): "one good star. now they want more than bookings."

### Chapter 4: one model, many questions (stages 7 to 9)

#### `4-01-opener.js`

- **Reader gets:** chapter 4 is about new kinds of questions, answered by new tables around the same dimensions.
- **Caption:** `cChapter('chapter 4', 'one model, many questions', 'months, steps, tickets and shared money')`.
- **People:** none.
- **Draw:** the star from the cover, small, with `fct_bookings` in the middle and `dim_listing_history` in place of `dim_listing`, and three new empty table boxes with dashed outlines being joined to the same dimensions, each with a question mark.
- **Accent:** no extra violet. One dashed box may be blue.
- **Bubbles:** none.

#### `4-02-one-row-per-month.js`

- **Reader gets:** a periodic snapshot has one row per listing and month, also when nothing happened, so an empty month shows as 0.
- **Caption:** "linh asks how full the homes were in march. the empty ones are missing."
- **People:** linh (left, unsure), an (right, happy).
- **Draw:** left, small, "counting the nights only", March: listing 8, 17. Two dashed empty rows under it with a cross: "12?", "23?". Right, the full grid titled `fct_listing_month`, grey "one row per listing and month": rows listing 8, 12, 23; columns January, February, March; cells `nights_booked`: 18 6 17, 2 5 0, 0 0 0. Below, two lines: "1 make every pair: CROSS JOIN months and listings" and "2 LEFT JOIN the nights, coalesce(..., 0)". Grey note: "fct_bookings has one row per event. this has one row per month."
- **Accent:** violet behind the March column. No blue.
- **Bubbles:**
  - linh: "are the empty homes gone?"
  - an: "no nights, so no rows. now every home has a row, even with 0."

#### `4-03-a-level-is-not-a-flow.js`

- **Reader gets:** nights add up over months, but a level such as "reviews so far" does not; over time you take the last value.
- **Caption:** "nights add up over three months. reviews so far do not."
- **People:** hoa (left, unsure), an (right, happy).
- **Draw:** a table for listing 8: columns January, February, March, "quarter". Row `nights_booked`: 18, 6, 17, "41" with a tick. Row `reviews_to_date`: 2, 5, 11, "18" crossed out and "11" with a tick. Under the second row three stacked bars that grow: 2 inside 5 inside 11. Grey note: "over homes you may add them. over months, take the last one."
- **Accent:** violet behind the correct `11`. No blue.
- **Bubbles:**
  - hoa: "18 reviews?"
  - an: "11. march already holds january and february."

#### `4-04-a-row-that-fills-up.js`

- **Reader gets:** an accumulating snapshot has one row per booking with one date per step, and the row fills up as the steps happen.
- **Caption:** "bao asks where bookings get stuck. an gives each booking one row for its whole life."
- **People:** bao (left, happy), an (right, happy).
- **Draw:** `fct_booking_lifecycle` with columns booked, confirmed, checked in, checked out, cancelled. The row of booking 44 drawn three times: "january 4": 01-04, 01-04, empty, empty, empty; "january 14": 01-14 added; "january 15": 01-15 added. Below, the row of booking 45: booked 01-08, three empty cells, cancelled 01-09. Empty cells are blank boxes on this page. Grey notes: "all dates are 2020"; "empty = NULL: it did not happen".
- **Accent:** violet behind the date added on january 15. No blue.
- **Bubbles:**
  - bao: "booking 45 stopped early."
  - an: "yes, cancelled after a day. and i can see the empty steps."

#### `4-05-shared-dimensions.js`

- **Reader gets:** when several facts share the same dimensions, their numbers can be compared; the bus matrix shows which ones do.
- **Caption:** "now there are support tickets too. do they get their own list of cities?"
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** a bus matrix. Columns `dim_date`, `dim_guest`, `dim_listing_history`. Rows bookings: tick tick tick; tickets: tick tick tick; payments: tick, "via booking", "via booking"; reviews: tick, "via booking", "via booking". Under it, a small warning: two lists, one with `HCMC`, one with `Ho Chi Minh City`, a cross between them, "two lists never match".
- **Accent:** violet behind the rows bookings and tickets (one swipe over both). No blue.
- **Bubbles:**
  - tuan: "same guests, same homes, same days."
  - an: "so tickets use the same dimensions. one city, one name."

#### `4-06-drill-across.js`

- **Reader gets:** to compare two facts, sum each one to the same grain first, then join the two results with a FULL JOIN.
- **Caption:** "linh wants bookings and tickets side by side. an never joins the two facts directly."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** two boxes at the top, "bookings, one row per city" and "tickets, one row per city", grey "june 2020". Arrows from both into `FULL JOIN t USING (city_name)`. Below, the table of block H. Label at the Singapore row: "tickets, but no bookings. a LEFT JOIN from the bookings would lose it". Grey note: "missing side: coalesce(b.bookings, 0)".
- **Accent:** violet behind the row `Singapore`. A blue circle around `FULL JOIN`.
- **Bubbles:**
  - linh: "ho chi minh city: 6 bookings, 4 tickets. why?"
  - an: "now that is a good question."

#### `4-07-many-to-many.js`

- **Reader gets:** a bridge table links many homes to many amenities, but each booking then appears once per amenity, so those rows must not be added up.
- **Caption:** "a home has many amenities. an amenity is in many homes."
- **People:** hoa (left, happy), an (right, neutral).
- **Draw:** three boxes: "booking 118, Sunrise Suite, 11,700,000", then the bridge `app.listing_amenities` (`listing_id`, `amenity_id`), grey "one row per pair", then the amenities air conditioning, pool, washer, wifi. Below, a report with four rows, each amenity with 11,700,000, and under it "46,800,000", crossed out. Grey note: "each row is true. the sum is not." At the bottom: "yes or no question? use EXISTS: it adds no rows".
- **Accent:** violet behind the `pool` row. No blue.
- **Bubbles:**
  - hoa: "so this booking counts for the pool, and for the wifi?"
  - an: "yes. just never add the four rows together."

#### `4-08-share-the-money.js`

- **Reader gets:** when money must be shared, each bridge row gets a weight, and the weights of one listing add up to 1.
- **Caption:** "bao pays the hosts. this home has three of them."
- **People:** bao (left, unsure), an (right, happy).
- **Draw:** left, "booking 118: 11,700,000". Three lines to three host cards from block I: "Quang Bui, 0.5, 5,850,000", "Nga Ho, 0.3, 3,510,000", "Duc Mai, 0.2, 2,340,000". A bracket on the right: "0.5 + 0.3 + 0.2 = 1" and "together 11,700,000", tick. Below, one line of SQL: `sum(f.amount_vnd * x.weight)`. Grey note: "weight = share_pct / 100".
- **Accent:** violet behind "together 11,700,000". No blue.
- **Bubbles:**
  - bao: "do i pay each host the full amount?"
  - an: "each one gets a share. the shares add up to 1."

#### `4-09-one-big-table.js`

- **Reader gets:** one big table is fine for readers who do not join, if it is built from the star, but things that never happened are not in it.
- **Caption:** "hoa wants no joins at all. an makes one wide table from the star."
- **People:** hoa (left, happy), an (right, happy).
- **Draw:** left, the small star with `dim_guest`, `dim_listing_history` and `dim_date`. An arrow to a wide table `obt_bookings`, grey "one row per booking", row 44: booked_on 2020-01-04, guest_country Singapore, city_name Hanoi, room_type entire home, amount_vnd 1,500,000, more columns. Below it, outside the table, two listing cards with dashed outlines: "23, Hidden Alley" and "24, Blue Door", label "never booked by june 30, so not in the table". Grey notes: "obt = one big table"; "wrong value? fix the star and rebuild".
- **Accent:** violet behind `obt_bookings`. The arrow is blue.
- **Bubbles:**
  - hoa: "one table. i can use this in a spreadsheet."
  - an: "good. but don\u2019t count our homes with it."

#### `4-10-four-questions-first.js`

- **Reader gets:** design a table in four steps, in this order: process, grain, dimensions, measures; then write the SQL.
- **Caption:** "linh asks what came in each month, and from whom. an writes no SQL yet."
- **People:** linh (left, happy), an (right, `point`, happy).
- **Draw:** four boxes in a row with arrows, an answer under each. "1 process": "a guest pays". "2 grain": "one row per payment, 563 rows". "3 dimensions": "date paid, guest, listing version, kind". "4 measures": "amount_vnd (refunds are negative)". Below, a paper "checks before anyone sees it", three lines with ticks: "the grain is unique", "every key finds its row", "rows and total match the app".
- **Accent:** violet behind "2 grain". No blue.
- **Bubbles:**
  - linh: "you are not typing."
  - an: "four answers first. then the SQL is easy."

#### `4-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 4 in one place.
- **Caption:** same layout as 1-11, with "chapter 4".
- **People:** an (left, happy).
- **Draw:** five lines: "three kinds of facts: per event, per period, per process"; "facts share the same dimensions"; "sum each fact first, then join the results"; "many to many: a bridge, with weights for money"; "process, grain, dimensions, measures. then SQL."
- **Accent:** violet behind "share the same dimensions". No blue.
- **Bubbles:**
  - an (`think:true`): "it always starts with the same question."

### Epilogue

#### `5-01-one-row-per-what.js`

- **Reader gets:** an is now the one who asks the question that finds most wrong totals: one row per what?
- **Caption:** "epilogue: a week later, hoa has a total that looks too good"
- **People:** hoa (left, unsure), an (right, happy), tuan far right and smaller, happy, in the background.
- **Draw:** hoa's spreadsheet as a window titled "bookings and payments": columns booking, amount, payment: 2, 3,000,000, deposit; 2, 3,000,000, balance. Under it "total 6,000,000" with a question mark. No crossing out: hoa has not found it yet.
- **Accent:** violet behind "total 6,000,000". No blue.
- **Bubbles:**
  - hoa: "my total is twice too big. why?"
  - an: "one row per what?"
  - tuan (`think:true`): "i asked that once."

#### `5-02-the-end.js`

- **Reader gets:** the story is over, and the free course is where you build these tables yourself.
- **Caption:** "the end" by hand at about 130px, then "you have seen the star. now build one." at 56px.
- **People:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, all happy, an `wave`. Names under the feet.
- **Draw:** a browser window with, 50px, "the course: data modeling", then "marklearndata.com/courses/#data-modeling" on its own line (the full link is https://marklearndata.com/courses/#data-modeling), then in grey "10 stages, 36 exercises, on your own computer. free."
- **Accent:** violet behind the course address. No blue.
- **Bubbles:** none.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble or a window, bubbles overlapping faces or each
other, a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent data.
Compare every number, date, key and line of SQL with this brief, character by character. Count the
violet swipes (one at most) and blue marks (one at most). Re-render until clean (usually two passes).
