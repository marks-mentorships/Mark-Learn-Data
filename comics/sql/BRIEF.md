# Comic brief: "SQL, drawn"

A 48-page comic for the course "SQL". It is one comic in a series. The first one, "the analytics
stack, drawn", lives in `comics/analytics-stack/`. This one keeps its format, its cast and its company.

The format is a picture-book comic: portrait pages, one panel per page, a big narration line at the
top, stick people talking in speech bubbles, lots of white space, one beat per page. The drawing
style is Mark's own (the `draw-like-me` kit): ink on white, rough.js, Architects Daughter
handwriting, a violet highlighter and one blue accent.

You do not need to read the course. Everything a page shows is in this file. Every query below was run
on the course's own data with the course's own tool, DuckDB 2.0.1, and every result is what it returned.
Copy them exactly, do not improvise.

## Files

- Page scripts: `comics/sql/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/sql/src/2-04-group-by.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
  Use exactly the file names in the page list.
- Each script writes `comics/sql/images/<same name>.png`. The PDF binds the PNGs in file-name order, so
  `images/` must hold only pages.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/sql/images/2-04-group-by.png
// kit: tools/comic-kit.js
// Reader gets: <the sentence from the page list>
```

- Render only your own files, from the root of the repo checkout you work in, with Node 22 (the default
  `node` is 18, which Playwright refuses):

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/sql/src/2-*.js
```

  The npm packages are already installed in `tools/`. Do not run npm again.
  Never run `tools/render.mjs` with no arguments: that re-renders every deck slide and every comic.

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is
  `comics/analytics-stack/images/0-02-cast.png`). Read it, never edit it.

## Helpers

From `tools/render.mjs` (see `tools/README.md`): `rect ell line curve arrow highlight text
signature person lines cyl frame`, colours `INK GREY BLUE VIOLET`, canvas size `W H`.

- `frame(x,y,w,h,'editor',title)` draws a file window and returns the y where its content starts.
  `'terminal'` draws a terminal, `'browser'` a web page.
- `lines(arr,x,y,size,lh)` prints several lines of code or output. Leading spaces are kept.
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

For result tables, copy the small `tbl` helper from `comics/analytics-stack/src/2-08-transform-is-select.js`
into your page: `tbl(x, y, [column widths], rowHeight, rows)`, first row is the header.

## Page rules

1. 1500x2000. One beat per page. Most pages: a caption at the top (1 to 3 lines, size 60 to 70),
   a scene with one to three people, and one to three speech bubbles.
2. People only via `person()`. Typical scale `s` 0.6 to 0.85, ground line `gy` about 1550 to 1800.
   The figure's hair top is at `gy-790*s`; point bubble tails there. On pages with a query and a
   result, `s` 0.5 to 0.55 and `gy` about 1880 is fine.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case. SQL, commands, table and column names, data values and error
   messages keep their real casing. Smallest text 38px. Captions 60 to 70px, bubbles 44 to 52px, SQL
   and tables 38 to 44px.
6. Real data on screens and papers. Queries, rows and numbers must match this brief.
7. One violet `highlight()` per page at most, behind the data that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). Chapter
   openers already use the violet swipe inside `cChapter`, so add no other there.
8. No logos: write a tool name by hand in a rough box.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is exactly 11 pages: an opener page (`cChapter`, then a small doodle), 9 story pages,
    and a last page "what an learned" that recaps the chapter in 5 short lines.

Extra rules for this comic, because most pages show a query and its result:

11. SQL keywords are UPPER CASE and names lower case, as in the course. Break lines exactly where this
    brief breaks them. SQL goes in an `editor` frame unless the page says terminal.
12. A result table is a header row and data rows. Leave out DuckDB's row of column types. Numbers go
    right-aligned or centred, text left-aligned, each column at a fixed x. Never line columns up with
    spaces: the handwriting font is not monospaced. Draw `NULL` in grey capitals, never as an empty cell.
13. A block may say "cut after n rows". Then draw those rows, a row of `...`, and the grey row count.
    Never invent the missing rows.
14. Space: below a three-line caption there is room for about 19 lines of 38px text (line height 48)
    above the people, counting SQL lines and table rows together. No page needs more. If a table is
    narrow, put it beside the people instead of above them.
15. Query plans are plain `rect` boxes joined by lines. They are simplified: draw only what the page
    lists, and no times. The data flows up, so arrows between boxes point up.
16. Text values use straight single quotes: `'Hanoi'`. In JS, wrap such lines in backticks or double
    quotes. Then compare the PNG with this brief character by character: a wrong quote, comma or
    bracket makes a query false. Bubbles and captions may use `\u2019`.
17. Draw ticks and crosses with `curve`/`line`, not with special characters.
18. `an`, `tuan` and the others are lowercase in captions and bubbles. Never write "he" or "she" for an,
    tuan, hoa or bao: use the name. Data names keep their capitals (`Emma Wilson`).
19. Do not name or draw any company, tool or repo that is not in this brief.
20. In a page's "Draw" line, text in straight quotes is a label to write by hand, and text in
    backticks is code or data to copy.

## Story

**When.** After the first comic, the terminal comic and the Git comic, when hoa and bao have joined. an has
written queries since the first week, and they run. But nobody has checked if they are right. Then linh reads
one of the numbers aloud, and it cannot be true. The query had shown no error. So tuan gives an a small copy
of the app's data, small enough to check every answer by hand, and an starts again from the first line.

**The thread through the whole comic:** a query that runs is not always right. Almost every chapter has a
number that looks fine and is wrong, and an learns the check that catches it.

**The cast.** All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | In this comic |
| --- | --- | --- |
| an | analyst | The main character. Learns every idea on the page. |
| linh | founder | Asks the business questions, and adds numbers up in her head. Not technical. |
| tuan | engineer | Built the app. Made the small copy so nobody queries the app db. Short, dry sentences. |
| hoa | marketing lead | Asks about users and referrals. Counts revenue as paid money. |
| bao | sales lead | Asks about cancellations and confirmed bookings. Would like to count pending money too. |

**The arc.** linh has one question for the whole comic: which city is doing best? Each chapter stands
alone, and each picks up where the last one ended.

1. *ask one table* (course stages 0 to 2). A wrong number sends an back to the start: tables, columns,
   sorting, filtering, and the missing values that made the number wrong.
2. *count and join* (stages 3 and 4). an counts, groups, and joins tables, and can answer linh for the
   first time: hanoi has the most completed bookings.
3. *steps, grain and time* (stages 5 to 7). linh asks about guests, money and months. Here the totals can double, and
   a day can go missing. an learns to work in steps and to ask "one row per what?".
4. *look across, look inside* (stages 8 and 9). an ranks, compares months, reads what the database does,
   and gives linh the final report: da nang earns the most. "best" depends on what you count.

Epilogue: hoa brings a number that looks too good, and now an is the one who asks the questions.

**How it fits the other comics.** Keep these rules:

- The data here is a **small practice copy**: 240 bookings made between december 2019 and may 2020.
  Never draw the big numbers of the first comic here (100M rows, 1.20M, 1.35M).
- Row 44 is the same as in the first comic: user 5 books listing 2 on 2020-01-04.
- The argument between hoa and bao is the one from the first comic. Its answer still holds: revenue
  means **paid** money. Paid plus pending gets its own name, `expected_revenue`.
- Write "Ho Chi Minh City", as in this data. Do not write "Saigon".

## Sample data

Everything lives in one DuckDB file, `homestay.duckdb`. DuckDB runs inside one program: no server, no
account, no password. Prices and amounts are US dollars.

### Block A: the five tables

| Table | One row is | Rows | Columns |
| --- | --- | --- | --- |
| `cities` | one city | 8 | id, name, region |
| `users` | one person, a guest or a host | 40 | id, name, email, phone, home_city, signed_up_on, referred_by |
| `listings` | one place to stay | 24 | id, host_id, city_id, title, price_per_night, max_guests, is_active |
| `bookings` | one booking | 240 | id, user_id, listing_id, created_at, check_in, check_out, guests, status, rating |
| `payments` | one payment try | 321 | id, booking_id, amount, method, status, created_at |

How they connect (an arrow goes from the foreign key to the primary key): `bookings.user_id` to `users.id`,
`bookings.listing_id` to `listings.id`, `listings.city_id` to `cities.id`, `payments.booking_id` to
`bookings.id`. (`listings.host_id` and `users.referred_by` also hold a `users.id`; no page draws them as arrows.)

Booking statuses: `completed`, `confirmed`, `cancelled`. Payment statuses: `paid`, `pending`, `failed`, `refunded`.

### Block B: building and opening the database (page 1-04)

```
$ source .venv/bin/activate
$ duckdb --version
v2.0.1 (Cyanoptera) 8d78114e90
$ duckdb homestay.duckdb -f data/load.sql
$ duckdb -readonly homestay.duckdb
homestay D SELECT user_id, listing_id FROM bookings WHERE id = 44;
```

The build command prints nothing when it works. `data/load.sql` reads five files in the folder `data`:
`cities.csv`, `users.csv`, `listings.csv`, `bookings.csv`, `payments.csv`. `homestay D` is the prompt of the
DuckDB shell. The answer is one row: `user_id` 5, `listing_id` 2.

### Blocks by page

Each block below carries the number of the page that uses it. The SQL is complete and runs as written.
The result is under it.

#### Block 1-02

Three rows of `users`, three of its columns.

```sql
SELECT id, name, home_city
FROM users
WHERE id IN (4, 5, 6)
ORDER BY id;
```

```text
id | name         | home_city
4  | Daniel Kim   | London
5  | Emma Wilson  | Hanoi
6  | Farid Hassan | Ho Chi Minh City
```

#### Block 1-03

Row 44, for the three cards on the page.

```sql
SELECT b.id, b.user_id, u.name,
       b.listing_id, l.title, b.created_at
FROM bookings AS b
JOIN users AS u ON u.id = b.user_id
JOIN listings AS l ON l.id = b.listing_id
WHERE b.id = 44;
```

```text
id | user_id | name        | listing_id | title         | created_at
44 | 5       | Emma Wilson | 2          | Lakeside Room | 2020-01-04 15:15:00
```

#### Block 1-05

```sql
SELECT title, price_per_night,
       price_per_night * 7 AS week_price
FROM listings
LIMIT 3;
```

```text
title                  | price_per_night | week_price
Old Quarter Loft       | 42.00           | 294.00
Lakeside Room          | 35.00           | 245.00
West Lake Family House | 88.00           | 616.00
```

#### Block 1-06

```sql
SELECT id, title, price_per_night
FROM listings
ORDER BY price_per_night DESC, id
LIMIT 5;
```

```text
id | title                  | price_per_night
23 | Han River Penthouse    | 210.00
12 | My Khe Villa           | 145.00
21 | Garden Villa Hue       | 95.00
3  | West Lake Family House | 88.00
6  | Riverside Apartment    | 75.00
```

#### Block 1-06 tie

The two places that tie.

```sql
SELECT id, title, price_per_night
FROM listings
WHERE price_per_night = 75
ORDER BY id;
```

```text
id | title               | price_per_night
6  | Riverside Apartment | 75.00
7  | Rooftop Flat        | 75.00
```

#### Block 1-07 wrong

```sql
SELECT title, city_id, price_per_night
FROM listings
WHERE city_id = 1 OR city_id = 2 AND price_per_night < 50
ORDER BY id;
```

```text
title                  | city_id | price_per_night
Old Quarter Loft       | 1       | 42.00
Lakeside Room          | 1       | 35.00
West Lake Family House | 1       | 88.00
Train Street Studio    | 1       | 29.50
District 1 Studio      | 2       | 48.00
Backpacker Room        | 2       | 18.00
Tiny Lakehouse         | 1       | 24.00
```

#### Block 1-07 right

```sql
SELECT title, city_id, price_per_night
FROM listings
WHERE (city_id = 1 OR city_id = 2) AND price_per_night < 50
ORDER BY id;
```

```text
title               | city_id | price_per_night
Old Quarter Loft    | 1       | 42.00
Lakeside Room       | 1       | 35.00
Train Street Studio | 1       | 29.50
District 1 Studio   | 2       | 48.00
Backpacker Room     | 2       | 18.00
Tiny Lakehouse      | 1       | 24.00
```

#### Block 1-08 first try

```sql
SELECT id, title
FROM listings
WHERE title LIKE '%Lake%'
ORDER BY id;
```

```text
id | title
2  | Lakeside Room
3  | West Lake Family House
22 | Tiny Lakehouse
```

#### Block 1-08 any case

```sql
SELECT id, title
FROM listings
WHERE lower(title) LIKE '%lake%'
ORDER BY id;
```

```text
id | title
2  | Lakeside Room
3  | West Lake Family House
16 | Quiet lake Cabin
22 | Tiny Lakehouse
```

#### Block 1-09

Three users, and what the test says about each.

```sql
SELECT name, home_city,
       home_city <> 'Hanoi' AS not_hanoi
FROM users
WHERE id IN (2, 5, 6)
ORDER BY id;
```

```text
name         | home_city        | not_hanoi
Ben Carter   | NULL             | NULL
Emma Wilson  | Hanoi            | false
Farid Hassan | Ho Chi Minh City | true
```

#### Block 1-09 wrong count

```sql
SELECT COUNT(*) AS users
FROM users
WHERE home_city <> 'Hanoi';
```

```text
users
24
```

#### Block 1-09 right count

```sql
SELECT COUNT(*) AS users
FROM users
WHERE home_city <> 'Hanoi' OR home_city IS NULL;
```

```text
users
32
```

#### Block 1-10

```sql
SELECT id, rating,
       CASE WHEN rating IS NULL THEN 'none'
            WHEN rating >= 4 THEN 'high'
            ELSE 'low'
       END AS label
FROM bookings
WHERE id IN (1, 3, 4)
ORDER BY id;
```

```text
id | rating | label
1  | NULL   | none
3  | 2      | low
4  | 4      | high
```

#### Block 1-10 without the first step

```sql
SELECT id, rating,
       CASE WHEN rating >= 4 THEN 'high'
            ELSE 'low'
       END AS label
FROM bookings
WHERE id IN (1, 3, 4)
ORDER BY id;
```

```text
id | rating | label
1  | NULL   | low
3  | 2      | low
4  | 4      | high
```

#### Block 2-02

```sql
SELECT COUNT(*) AS listings,
       MIN(price_per_night) AS lowest,
       MAX(price_per_night) AS highest,
       ROUND(AVG(price_per_night), 2) AS average
FROM listings;
```

```text
listings | lowest | highest | average
24       | 12.00  | 210.00  | 58.27
```

#### Block 2-03 rows

The six bookings.

```sql
SELECT id, rating
FROM bookings
WHERE id BETWEEN 99 AND 104
ORDER BY id;
```

```text
id  | rating
99  | 4
100 | 5
101 | 1
102 | 5
103 | NULL
104 | NULL
```

#### Block 2-03

```sql
SELECT COUNT(*) AS bookings,
       COUNT(rating) AS rated,
       AVG(rating) AS average
FROM bookings
WHERE id BETWEEN 99 AND 104;
```

```text
bookings | rated | average
6        | 4     | 3.75
```

#### Block 2-04

```sql
SELECT city_id, COUNT(*) AS listings
FROM listings
GROUP BY city_id
ORDER BY city_id;
```

```text
city_id | listings
1       | 5
2       | 4
3       | 5
4       | 4
5       | 3
6       | 3
```

#### Block 2-05 rows

The ten bookings.

```sql
SELECT id, status, guests
FROM bookings
WHERE id BETWEEN 205 AND 214
ORDER BY id;
```

```text
id  | status    | guests
205 | completed | 2
206 | cancelled | 1
207 | completed | 3
208 | completed | 3
209 | confirmed | 4
210 | confirmed | 2
211 | confirmed | 1
212 | completed | 4
213 | confirmed | 1
214 | cancelled | 2
```

#### Block 2-05

```sql
SELECT status, COUNT(*) AS bookings
FROM bookings
WHERE id BETWEEN 205 AND 214
  AND guests >= 2
GROUP BY status
HAVING COUNT(*) >= 2
ORDER BY status;
```

```text
status    | bookings
completed | 4
confirmed | 2
```

#### Block 2-06

```sql
SELECT listing_id,
       COUNT(*) AS bookings,
       SUM(CASE WHEN status = 'cancelled'
                THEN 1 ELSE 0 END) AS cancelled
FROM bookings
WHERE listing_id IN (2, 6)
GROUP BY listing_id
ORDER BY listing_id;
```

```text
listing_id | bookings | cancelled
2          | 10       | 0
6          | 7        | 3
```

#### Block 2-07

```sql
SELECT b.id, u.name AS guest, l.title
FROM bookings AS b
JOIN users AS u ON u.id = b.user_id
JOIN listings AS l ON l.id = b.listing_id
WHERE b.id = 44;
```

```text
id | guest       | title
44 | Emma Wilson | Lakeside Room
```

#### Block 2-08

```sql
SELECT c.name AS city, l.title
FROM cities AS c
LEFT JOIN listings AS l ON l.city_id = c.id
WHERE c.region = 'North'
ORDER BY c.id, l.id;
```

```text
city      | title
Hanoi     | Old Quarter Loft
Hanoi     | Lakeside Room
Hanoi     | West Lake Family House
Hanoi     | Train Street Studio
Hanoi     | Tiny Lakehouse
Hai Phong | NULL
Sa Pa     | NULL
```

#### Block 2-08 only the empty ones

```sql
SELECT c.name AS city
FROM cities AS c
LEFT JOIN listings AS l ON l.city_id = c.id
WHERE l.id IS NULL
ORDER BY c.name;
```

```text
city
Hai Phong
Sa Pa
```

#### Block 2-09 in ON

```sql
SELECT c.name AS city, l.title
FROM cities AS c
LEFT JOIN listings AS l
  ON l.city_id = c.id AND l.price_per_night > 90
ORDER BY c.id, l.id;
```

```text
city             | title
Hanoi            | NULL
Ho Chi Minh City | NULL
Da Nang          | My Khe Villa
Da Nang          | Han River Penthouse
Hoi An           | NULL
Hue              | Garden Villa Hue
Da Lat           | NULL
Hai Phong        | NULL
Sa Pa            | NULL
```

#### Block 2-09 in WHERE

```sql
SELECT c.name AS city, l.title
FROM cities AS c
LEFT JOIN listings AS l
  ON l.city_id = c.id
WHERE l.price_per_night > 90
ORDER BY c.id, l.id;
```

```text
city    | title
Da Nang | My Khe Villa
Da Nang | Han River Penthouse
Hue     | Garden Villa Hue
```

#### Block 2-10

```sql
SELECT c.name AS city, COUNT(b.id) AS bookings
FROM cities AS c
LEFT JOIN listings AS l ON l.city_id = c.id
LEFT JOIN bookings AS b
  ON b.listing_id = l.id AND b.status = 'completed'
GROUP BY c.name
ORDER BY bookings DESC, city;
```

```text
city             | bookings
Hanoi            | 39
Da Nang          | 36
Da Lat           | 30
Ho Chi Minh City | 30
Hoi An           | 29
Hue              | 19
Hai Phong        | 0
Sa Pa            | 0
```

#### Block 2-10 with COUNT(*)

Only for the small note: the two empty cities would show 1.

```sql
SELECT c.name AS city, COUNT(*) AS wrong_count
FROM cities AS c
LEFT JOIN listings AS l ON l.city_id = c.id
LEFT JOIN bookings AS b
  ON b.listing_id = l.id AND b.status = 'completed'
WHERE c.name IN ('Hai Phong', 'Sa Pa')
GROUP BY c.name
ORDER BY city;
```

```text
city      | wrong_count
Hai Phong | 1
Sa Pa     | 1
```

#### Block 3-02 inner

```sql
SELECT MAX(price_per_night) FROM listings;
```

```text
max(price_per_night)
210.00
```

#### Block 3-02

```sql
SELECT title, price_per_night
FROM listings
WHERE price_per_night =
      (SELECT MAX(price_per_night) FROM listings);
```

```text
title               | price_per_night
Han River Penthouse | 210.00
```

#### Block 3-03 trap

```sql
SELECT name
FROM users
WHERE id NOT IN (SELECT referred_by FROM users);
```

No rows, and no error. Draw the header and "0 rows".

#### Block 3-03 repaired

Cut after 3 rows.

```sql
SELECT name
FROM users
WHERE id NOT IN (SELECT referred_by FROM users
                 WHERE referred_by IS NOT NULL)
ORDER BY id;
```

```text
name
Isabel Cruz
Lena Fischer
Minh Do
...
```

Row count: 30.

#### Block 3-03 how many NULLs

Only for the note.

```sql
SELECT COUNT(*) AS not_referred
FROM users
WHERE referred_by IS NULL;
```

```text
not_referred
23
```

#### Block 3-04

```sql
WITH per_city AS (
    SELECT city_id, COUNT(*) AS listings
    FROM listings
    GROUP BY city_id
)
SELECT ROUND(AVG(listings), 2) AS avg_listings
FROM per_city;
```

```text
avg_listings
4.0
```

#### Block 3-05 bookings

```sql
SELECT id, listing_id, check_in, check_out, status
FROM bookings
WHERE id = 44;
```

```text
id | listing_id | check_in   | check_out  | status
44 | 2          | 2020-01-17 | 2020-01-21 | completed
```

#### Block 3-05 payments

```sql
SELECT id, booking_id, amount, status
FROM payments
WHERE booking_id = 44
ORDER BY id;
```

```text
id | booking_id | amount | status
58 | 44         | 42.00  | paid
60 | 44         | 98.00  | paid
```

#### Block 3-06 rows

```sql
SELECT b.id, b.guests, p.amount
FROM bookings AS b
JOIN payments AS p ON p.booking_id = b.id
WHERE b.id = 36
ORDER BY p.id;
```

```text
id | guests | amount
36 | 3      | 33.00
36 | 3      | 77.00
```

#### Block 3-06 sum

```sql
SELECT SUM(b.guests) AS guests, SUM(p.amount) AS amount
FROM bookings AS b
JOIN payments AS p ON p.booking_id = b.id
WHERE b.id = 36;
```

```text
guests | amount
6      | 110.00
```

#### Block 3-06 check

```sql
SELECT COUNT(*) AS joined_rows,
       COUNT(DISTINCT b.id) AS bookings
FROM bookings AS b
JOIN payments AS p ON p.booking_id = b.id;
```

```text
joined_rows | bookings
321         | 215
```

#### Block 3-07 before

Only the number in the "before" box.

```sql
SELECT SUM(b.guests) AS guests
FROM bookings AS b
LEFT JOIN payments AS p
  ON p.booking_id = b.id AND p.status = 'paid'
WHERE b.status = 'completed';
```

```text
guests
474
```

#### Block 3-07

```sql
WITH paid_per_booking AS (
    SELECT booking_id, SUM(amount) AS paid
    FROM payments
    WHERE status = 'paid'
    GROUP BY booking_id
)
SELECT SUM(b.guests) AS guests, SUM(p.paid) AS paid_amount
FROM bookings AS b
LEFT JOIN paid_per_booking AS p ON p.booking_id = b.id
WHERE b.status = 'completed';
```

```text
guests | paid_amount
372    | 27336.65
```

#### Block 3-08

```sql
SELECT SUM(CASE WHEN status = 'paid'
                THEN amount ELSE 0 END) AS paid_revenue,
       SUM(CASE WHEN status IN ('paid', 'pending')
                THEN amount ELSE 0 END) AS expected_revenue
FROM payments;
```

```text
paid_revenue | expected_revenue
31060.65     | 34085.00
```

#### Block 3-09 lost

```sql
SELECT COUNT(*) AS bookings
FROM bookings
WHERE created_at BETWEEN '2020-01-01' AND '2020-01-31';
```

```text
bookings
45
```

#### Block 3-09 safe

```sql
SELECT COUNT(*) AS bookings
FROM bookings
WHERE created_at >= '2020-01-01'
  AND created_at < '2020-02-01';
```

```text
bookings
47
```

#### Block 3-09 the lost two

```sql
SELECT id, created_at
FROM bookings
WHERE created_at >= '2020-01-31'
  AND created_at < '2020-02-01'
ORDER BY id;
```

```text
id | created_at
84 | 2020-01-31 14:29:00
85 | 2020-01-31 14:45:00
```

#### Block 3-10 without a calendar

```sql
SELECT CAST(created_at AS DATE) AS day,
       COUNT(*) AS new_bookings
FROM bookings
WHERE created_at >= '2020-01-01' AND created_at < '2020-01-06'
GROUP BY 1
ORDER BY 1;
```

```text
day        | new_bookings
2020-01-01 | 2
2020-01-03 | 2
2020-01-04 | 2
2020-01-05 | 1
```

#### Block 3-10

```sql
SELECT CAST(t.day AS DATE) AS day,
       COUNT(b.id) AS new_bookings
FROM generate_series(DATE '2020-01-01',
                     DATE '2020-01-05',
                     INTERVAL 1 DAY) AS t(day)
LEFT JOIN bookings AS b
  ON CAST(b.created_at AS DATE) = t.day
GROUP BY t.day
ORDER BY t.day;
```

```text
day        | new_bookings
2020-01-01 | 2
2020-01-02 | 0
2020-01-03 | 2
2020-01-04 | 2
2020-01-05 | 1
```

#### Block 4-02 GROUP BY

```sql
SELECT city_id,
       ROUND(AVG(price_per_night), 2) AS city_avg
FROM listings
WHERE city_id IN (5, 6)
GROUP BY city_id
ORDER BY city_id;
```

```text
city_id | city_avg
5       | 62.0
6       | 47.33
```

#### Block 4-02 OVER

```sql
SELECT title, city_id, price_per_night,
       ROUND(AVG(price_per_night)
             OVER (PARTITION BY city_id), 2) AS city_avg
FROM listings
WHERE city_id IN (5, 6)
ORDER BY city_id, id;
```

```text
title               | city_id | price_per_night | city_avg
Citadel Guesthouse  | 5       | 33.00           | 62.0
Perfume River House | 5       | 58.00           | 62.0
Garden Villa Hue    | 5       | 95.00           | 62.0
Quiet lake Cabin    | 6       | 47.00           | 47.33
Pine Hill Cottage   | 6       | 64.00           | 47.33
Flower Garden Room  | 6       | 31.00           | 47.33
```

#### Block 4-03

```sql
SELECT title, price_per_night AS price,
       ROW_NUMBER() OVER (ORDER BY price_per_night DESC, id)
         AS row_number,
       RANK() OVER (ORDER BY price_per_night DESC) AS rank,
       DENSE_RANK() OVER (ORDER BY price_per_night DESC)
         AS dense_rank
FROM listings
WHERE city_id = 4
ORDER BY row_number;
```

```text
title               | price | row_number | rank | dense_rank
Lantern House       | 55.00 | 1          | 1    | 1
Rice Field Homestay | 38.00 | 2          | 2    | 2
Tailor Street Room  | 38.00 | 3          | 2    | 2
An Bang Tent        | 12.00 | 4          | 4    | 3
```

#### Block 4-04

```sql
WITH numbered AS (
    SELECT city_id, title, price_per_night,
           ROW_NUMBER() OVER (PARTITION BY city_id
               ORDER BY price_per_night, id) AS n
    FROM listings
)
SELECT city_id, title, price_per_night
FROM numbered
WHERE n = 1
ORDER BY city_id;
```

```text
city_id | title              | price_per_night
1       | Tiny Lakehouse     | 24.00
2       | Backpacker Room    | 18.00
3       | Surf Shack         | 26.00
4       | An Bang Tent       | 12.00
5       | Citadel Guesthouse | 33.00
6       | Flower Garden Room | 31.00
```

#### Block 4-04 QUALIFY

Same result in one step.

```sql
SELECT city_id, title, price_per_night
FROM listings
QUALIFY ROW_NUMBER() OVER (PARTITION BY city_id
    ORDER BY price_per_night, id) = 1
ORDER BY city_id;
```

```text
city_id | title              | price_per_night
1       | Tiny Lakehouse     | 24.00
2       | Backpacker Room    | 18.00
3       | Surf Shack         | 26.00
4       | An Bang Tent       | 12.00
5       | Citadel Guesthouse | 33.00
6       | Flower Garden Room | 31.00
```

#### Block 4-05

```sql
WITH monthly AS (
    SELECT CAST(date_trunc('month', created_at) AS DATE)
             AS month,
           COUNT(*) AS bookings
    FROM bookings
    GROUP BY 1
)
SELECT month, bookings,
       SUM(bookings) OVER (ORDER BY month) AS total_so_far
FROM monthly
ORDER BY month;
```

```text
month      | bookings | total_so_far
2019-12-01 | 38       | 38
2020-01-01 | 47       | 85
2020-02-01 | 43       | 128
2020-03-01 | 35       | 163
2020-04-01 | 34       | 197
2020-05-01 | 43       | 240
```

#### Block 4-06

```sql
WITH monthly AS (
    SELECT CAST(date_trunc('month', created_at) AS DATE)
             AS month,
           COUNT(*) AS bookings
    FROM bookings
    GROUP BY 1
)
SELECT month, bookings,
       LAG(bookings) OVER (ORDER BY month) AS previous
FROM monthly
ORDER BY month;
```

```text
month      | bookings | previous
2019-12-01 | 38       | NULL
2020-01-01 | 47       | 38
2020-02-01 | 43       | 47
2020-03-01 | 35       | 43
2020-04-01 | 34       | 35
2020-05-01 | 43       | 34
```

#### Block 4-06 growth

The january number in the note.

```sql
SELECT ROUND(100.0 * (47 - 38) / 38, 1) AS change_pct;
```

```text
change_pct
23.7
```

#### Block 4-07

The page draws the plan of this query.

```sql
SELECT b.id, l.title
FROM bookings AS b
JOIN listings AS l ON l.id = b.listing_id
WHERE b.status = 'completed';
```

Row count: 183. Do not draw the rows.

#### Block 4-08 broken

```sql
SELECT b.id AS booking_id, c.name AS city
FROM bookings AS b, listings AS l, cities AS c
WHERE l.id = b.listing_id
  AND b.status = 'confirmed';
```

Row count: 168. Do not draw the rows.

#### Block 4-08 repaired

```sql
SELECT b.id AS booking_id, c.name AS city
FROM bookings AS b
JOIN listings AS l ON l.id = b.listing_id
JOIN cities AS c ON c.id = l.city_id
WHERE b.status = 'confirmed';
```

Row count: 21. Do not draw the rows.

#### Block 4-09 text test

```sql
SELECT id FROM bookings
WHERE strftime(created_at, '%Y-%m') = '2020-03';
```

Row count: 35. Do not draw the rows.

#### Block 4-09 range

```sql
SELECT id FROM bookings
WHERE created_at >= '2020-03-01'
  AND created_at < '2020-04-01';
```

Row count: 35. Do not draw the rows.

#### Block 4-10

The page draws the two named steps as boxes and only the last `SELECT` as text.

```sql
WITH paid_per_booking AS (
    SELECT booking_id, SUM(amount) AS paid
    FROM payments
    WHERE status = 'paid'
    GROUP BY booking_id
),
per_city AS (
    SELECT c.name AS city,
           COUNT(b.id) AS bookings,
           COALESCE(SUM(p.paid), 0) AS paid_revenue
    FROM cities AS c
    LEFT JOIN listings AS l ON l.city_id = c.id
    LEFT JOIN bookings AS b
      ON b.listing_id = l.id AND b.status <> 'cancelled'
    LEFT JOIN paid_per_booking AS p ON p.booking_id = b.id
    GROUP BY c.name
)
SELECT city, bookings, paid_revenue,
       RANK() OVER (ORDER BY paid_revenue DESC)
         AS revenue_rank
FROM per_city
ORDER BY revenue_rank, city;
```

```text
city             | bookings | paid_revenue | revenue_rank
Da Nang          | 42       | 8357.80      | 1
Da Lat           | 36       | 5806.50      | 2
Hanoi            | 43       | 5549.45      | 3
Ho Chi Minh City | 31       | 4290.00      | 4
Hoi An           | 32       | 3989.00      | 5
Hue              | 20       | 3067.90      | 6
Hai Phong        | 0        | 0.00         | 7
Sa Pa            | 0        | 0.00         | 7
```

## Page list

48 pages: 2 front, 4 x 11 chapter pages, 2 epilogue. "Accent" says where the one violet swipe and
the optional blue mark go. "Block" names point to "Blocks by page" above.

### Front matter

#### `0-01-cover.js`

- **Reader gets:** this is a comic about SQL: a person asks a table a question and gets rows back.
- **Caption:** no `cCaption`. Title by hand, about 150px: "SQL," and "drawn". Under it in grey, 50px: "a comic in four chapters".
- **People:** an (label "an"), pose `point` at the window, mood happy.
- **Draw:** in the middle, an `editor` window titled `question.sql` with two lines, about 60px: `SELECT name, region` and `FROM cities;`. A curved arrow from it to a small table with the header `name`, `region` and three rows: `Hanoi`, `North`; `Ho Chi Minh City`, `South`; `Da Nang`, `Central`. In grey below the table: "...".
- **Accent:** violet behind the row `Hanoi`, `North`. The arrow is blue.
- **Bubbles:** none.

#### `0-02-cast.js`

- **Reader gets:** who is in the story, and what the four chapters teach.
- **Caption:** "the same homestay booking app in hanoi. new questions for its data."
- **People:** linh, tuan, an, hoa, bao in one row, `s` about 0.55, x at 170, 460, 750, 1040, 1330. Under each: name, role in grey, and one grey line (38px): linh / founder / "asks questions"; tuan / engineer / "built the app"; an / analyst / "finds answers"; hoa / marketing lead / "asks who"; bao / sales lead / "asks how much".
- **Draw:** below the row, a contents box with four lines: "1  ask one table", "2  count and join", "3  steps, grain and time", "4  look across, look inside".
- **Accent:** violet behind the contents line of chapter 1. No blue.
- **Bubbles:**
  - linh: "which city is doing best?"
  - an: "my query runs. i just don't know if it's right."

### Chapter 1: ask one table (stages 0 to 2)

#### `1-01-opener.js`

- **Reader gets:** chapter 1 is about asking one table for exactly the rows you want.
- **Caption:** `cChapter('chapter 1', 'ask one table', 'a wrong number sends an back to the first line')`.
- **People:** none.
- **Draw:** a rough empty table of five columns and six rows. One column and one row are drawn in ink, the rest in grey. A small paper note leans on it with "24?" written on it.
- **Accent:** no extra violet. A blue circle around "24?".
- **Bubbles:** none.

#### `1-02-a-table.js`

- **Reader gets:** a database keeps data in tables; one row is one thing, one column is one fact about every thing, and one cell holds one value.
- **Caption:** "an's last query ran without an error. linh does the sum, and the number is wrong. so: back to the start."
- **People:** linh (left, unsure), an (right, `think`, unsure).
- **Draw:** a large table named `users` from block 1-02, header and 3 rows, text about 46px. Three labels with short lines: along the row `5`, `Emma Wilson`, `Hanoi`: "a row: one user"; above the column `home_city`: "a column: the city of every user"; at the cell `London`: "a cell: one value". In grey under the table: "a small part of the table: 3 of its 40 rows, 3 of its 7 columns".
- **Accent:** violet behind the row of `Emma Wilson`. No blue.
- **Bubbles:**
  - linh: "40 users, 8 live in hanoi. so why does it say 24 outside?"
  - an: "it ran without any error."

#### `1-03-five-tables.js`

- **Reader gets:** the data sits in five tables, and an id stored in one table points to a row in another.
- **Caption:** "tuan makes a small copy of the app's data: five tables that point at each other."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** top half: five rough boxes with name and row count: `users` 40, `bookings` 240, `payments` 321, `listings` 24, `cities` 8. Four arrows, each from the box that stores the id to the box it points at: `bookings` to `users`, `bookings` to `listings`, `payments` to `bookings`, `listings` to `cities`. Below: one card `bookings` with `id 44`, `user_id 5`, `listing_id 2`, and two cards it points at: `users` with `id 5`, `Emma Wilson`, and `listings` with `id 2`, `Lakeside Room`. Label at `id 44`: "primary key: names one row"; label at `user_id 5`: "foreign key: an id from another table".
- **Accent:** violet behind the card `id 44`. One blue arrow, from `user_id 5` to the card of `Emma Wilson`.
- **Bubbles:**
  - tuan: "small enough to check every answer by hand."
  - an: "row 44! user 5 booked listing 2."

#### `1-04-build-and-open.js`

- **Reader gets:** the whole database is one file; you build it once from five CSV files and then open it read-only.
- **Caption:** "DuckDB is a database in one file. an builds it, then opens it so that nothing can be changed."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** a wide terminal with block B in full (38px; the last line is the shell). Beside the lines, three grey labels: at the build line "five CSV files become five tables"; at `-readonly` "look, but do not change"; at `homestay D` "DuckDB's prompt". Under the terminal the answer as a small table: `user_id` 5, `listing_id` 2. A picture beside it: five small papers with `.csv` on them, an arrow, one cylinder (`cyl`) named `homestay.duckdb`. Grey note: "no answer? you forgot the ; at the end".
- **Accent:** violet behind `-readonly`. The arrow from the papers to the cylinder is blue.
- **Bubbles:**
  - tuan: "no server, no password. one file."
  - an: "and i can't break it."

#### `1-05-pick-and-compute.js`

- **Reader gets:** SELECT names the columns you want, FROM names the table, and AS names a column you compute.
- **Caption:** "you say which columns you want. the database works out how to get them."
- **People:** linh (left, happy), an (right, `point` at the query).
- **Draw:** an editor window with the SQL of block 1-05. Labels with lines: `SELECT` "give me these columns"; `price_per_night * 7` "computed. the table does not change"; `AS week_price` "the new column's name"; `FROM listings` "from this table"; `LIMIT 3` "only 3 rows". Under it the result table, 3 rows. A grey box at the side: "the trap: forget a comma" with `SELECT title price_per_night` and "it runs! you get the titles, under the name price_per_night."
- **Accent:** violet behind the column `week_price` in the result. No blue.
- **Bubbles:**
  - linh: "what does a week cost?"
  - an: "294 dollars in the Old Quarter Loft."

#### `1-06-sort-and-cut.js`

- **Reader gets:** a table has no order of its own; ORDER BY sorts, a second column breaks ties, and LIMIT cuts after the sorting.
- **Caption:** "linh wants the five most expensive places. two places cost the same. who is number five?"
- **People:** linh (left, happy), an (right, `think`).
- **Draw:** an editor window with the SQL of block 1-06 and the result table with 5 rows. Below the fifth row a dashed cut line, and under it in grey the row that just missed: `7`, `Rooftop Flat`, `75.00`. Label at `DESC`: "high to low"; at `, id`: "equal price? the smaller id goes first"; at `LIMIT 5`: "cut last".
- **Accent:** violet behind `, id` in the SQL. A blue circle around the two prices `75.00`.
- **Bubbles:**
  - an: "without the id, either one could come fifth."
  - linh: "then settle it. same list every time."

#### `1-07-and-before-or.js`

- **Reader gets:** WHERE keeps the rows that pass a test, and SQL reads AND before OR, so put brackets around the OR.
- **Caption:** "which places cost under 50 dollars, in hanoi or ho chi minh city?"
- **People:** an (left, unsure), tuan (right, neutral).
- **Draw:** an editor window with the SQL of block "1-07 wrong", and its result with all 7 rows. The row `West Lake Family House`, `1`, `88.00` stands out. Beside or under it the repaired line alone: `WHERE (city_id = 1 OR city_id = 2) AND price_per_night < 50`, with "6 rows. the 88.00 is gone". A small grey picture: how SQL reads the first one: `city_id = 1` or [ `city_id = 2` and `price < 50` ], with a drawn bracket around the last two. Grey notes: "city 1 = Hanoi, city 2 = Ho Chi Minh City" and "shorter: city_id IN (1, 2)".
- **Accent:** violet behind the `88.00` row. A blue circle around the brackets of the repaired line (one long oval around `(city_id = 1 OR city_id = 2)`).
- **Bubbles:**
  - an: "88 dollars? i said under 50!"
  - tuan: "you said it about city 2 only."

#### `1-08-search-text.js`

- **Reader gets:** LIKE matches text against a pattern and cares about capitals, so compare in lower case to miss nothing.
- **Caption:** "hoa wants every place with a lake in its name. % stands for any text, or none."
- **People:** hoa (left, happy), an (right, happy).
- **Draw:** two editor windows, one above the other, each with its result beside it. First: the `WHERE` line of block "1-08 first try", 3 titles. Second: the `WHERE` line of block "1-08 any case", 4 titles. The extra one is `Quiet lake Cabin`. Label at the first `%`: "anything before"; at the second `%`: "anything after"; at `lower(title)`: "make it all lower case first". Put `SELECT id, title FROM listings` once at the top in grey.
- **Accent:** violet behind `Quiet lake Cabin` in the second result. A blue circle around `lower(title)`.
- **Bubbles:**
  - hoa: "you missed the cabin in da lat."
  - an: "small l. LIKE cares about capitals."

#### `1-09-the-missing-eight.js`

- **Reader gets:** NULL means unknown, a test on an unknown value is not true, and WHERE drops the row without a word.
- **Caption:** "an finds the wrong number. eight users never told us their city."
- **People:** linh (left, happy), an (right, `wave`, happy).
- **Draw:** top: the test `home_city <> 'Hanoi'` as a sign over three buckets. Bucket 1 "true: kept" with 24 and `Farid Hassan, Ho Chi Minh City`; bucket 2 "false: dropped" with 8 and `Emma Wilson, Hanoi`; bucket 3 "unknown: dropped too" with 8 and `Ben Carter, NULL`. Below: the repaired line `WHERE home_city <> 'Hanoi' OR home_city IS NULL` and "32". Grey notes: "`= NULL` never matches. write IS NULL" and "`COALESCE(home_city, 'unknown')` shows a word instead of NULL".
- **Accent:** violet behind the third bucket's 8. Blue circle around the 32.
- **Bubbles:**
  - linh: "24 plus 8 is 32. that's my number!"
  - an: "eight were unknown. the filter dropped them silently."

#### `1-10-case.js`

- **Reader gets:** CASE turns a value into a label, the first test that is true wins, and a missing value needs its own test at the top.
- **Caption:** "CASE gives each row a label. the tests run from top to bottom, and the first match wins."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** left or top, an editor window with the `CASE ... END AS label` lines of block 1-10. Beside it a staircase of three steps going down: `rating IS NULL` with an exit "none", `rating >= 4` with an exit "high", `ELSE` with an exit "low". Three balls are at their exits: `NULL` (booking 1) at "none", `4` (booking 4) at "high", `2` (booking 3) at "low". Below, a small table with four columns: `id`, `rating`, "with the first step", "without it": 1, NULL, none, low; 3, 2, low, low; 4, 4, high, high.
- **Accent:** violet behind the wrong `low` of booking 1 in the last column. No blue.
- **Bubbles:**
  - tuan: "no rating is not a bad rating."
  - an: "so i ask about NULL first."

#### `1-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 1 in one place.
- **Caption:** small grey "chapter 1", then "what an learned" at about 90px, as in the first comic.
- **People:** an (left, happy).
- **Draw:** five lines, 50px, each with a rough bullet: "SELECT picks columns, WHERE keeps rows"; "no ORDER BY, no order. add an id to break ties"; "AND goes before OR: use brackets"; "NULL is unknown. WHERE drops it silently"; "a query that runs can still be wrong".
- **Accent:** violet behind "can still be wrong". No blue.
- **Bubbles:**
  - an (`think:true`): "i can list rows. linh wants totals."

### Chapter 2: count and join (stages 3 and 4)

#### `2-01-opener.js`

- **Reader gets:** chapter 2 is about counting rows in groups and putting two tables side by side.
- **Caption:** `cChapter('chapter 2', 'count and join', 'how many bookings does each city have?')`.
- **People:** none.
- **Draw:** left, three piles of cards of different heights with the tags `Hanoi`, `Da Nang`, `Hue`. Right, two small tables with a line that connects a cell of one to a cell of the other.
- **Accent:** no extra violet. The connecting line may be blue.
- **Bubbles:** none.

#### `2-02-many-rows-one-number.js`

- **Reader gets:** an aggregate such as COUNT, MIN, MAX, SUM or AVG turns many rows into one value.
- **Caption:** "an aggregate eats many rows and gives back one number."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** a funnel. Above it a loose stack of 24 thin strips (write only three on them: `42.00`, `35.00`, `88.00`), tag "24 rows go in". Under the funnel the result table of block 2-02 with its one row, tag "1 row comes out". Beside the funnel an editor window with the SQL of block 2-02. Grey note: "SUM adds them up. ROUND(x, 2) keeps two decimals".
- **Accent:** violet behind `58.27`. No blue.
- **Bubbles:**
  - linh: "what does a night cost here?"
  - an: "58.27 on average. from 12 to 210."

#### `2-03-count-what-exactly.js`

- **Reader gets:** COUNT(*) counts rows, COUNT(column) skips NULL, and AVG divides only by the values that exist.
- **Caption:** "six bookings, two without a rating. how many is that?"
- **People:** an (`think`, happy), tuan (neutral).
- **Draw:** the six bookings of block "2-03 rows" as six cards in a row: id on top, rating big: 4, 5, 1, 5, NULL, NULL. A bracket under all six: `COUNT(*)` = 6, "rows". A bracket under the first four: `COUNT(rating)` = 4, "values". Below: `AVG(rating)`: "15 / 4 = 3.75" and in grey with a cross "not 15 / 6". Grey note: "COUNT(DISTINCT user_id) counts different values: each user once".
- **Accent:** violet behind "15 / 4 = 3.75". No blue.
- **Bubbles:**
  - an: "a missing rating is not a zero."
  - tuan: "so it must not pull the average down."

#### `2-04-group-by.js`

- **Reader gets:** GROUP BY makes one pile of rows per value, and each pile becomes one row of the result.
- **Caption:** "GROUP BY sorts the rows into piles. each pile becomes one row."
- **People:** an (`point` at the piles, happy).
- **Draw:** left: an editor window with the SQL of block 2-04. Middle: six piles of house cards with the heights 5, 4, 5, 4, 3, 3 and the tags "city 1" to "city 6". Right or below: the result table with 6 rows. Box with the rule: "every column in SELECT is in GROUP BY, or inside an aggregate." Under it in grey: "add title to the SELECT? error: a pile has many titles".
- **Accent:** violet behind the rule. Blue arrow from the pile of city 1 to its row `1`, `5`.
- **Bubbles:**
  - an: "24 listings, 6 piles, 6 rows."

#### `2-05-two-gates.js`

- **Reader gets:** WHERE filters rows before they are grouped, and HAVING filters the groups after.
- **Caption:** "there are two gates. WHERE stops rows. HAVING stops groups."
- **People:** an (small, `s` 0.5, happy), tuan (small, neutral).
- **Draw:** a road from left to right with the ten bookings of block "2-05 rows" as small cards (id and guests). Gate 1, sign `WHERE guests >= 2`: cards 206, 211 and 213 (1 guest each) are stopped. After it three piles: `completed` 4 (205, 207, 208, 212), `confirmed` 2 (209, 210), `cancelled` 1 (214). Gate 2, sign `HAVING COUNT(*) >= 2`: the pile `cancelled` is stopped. At the end the result table: completed 4, confirmed 2. Bottom strip in grey, 38px: "the order SQL works in:" `FROM`, `WHERE`, `GROUP BY`, `HAVING`, `SELECT`, `ORDER BY`, `LIMIT` joined by small arrows. Do not draw the full query.
- **Accent:** violet behind the sign `HAVING COUNT(*) >= 2`. No blue.
- **Bubbles:**
  - an: "WHERE can't count. the piles don't exist yet."
  - tuan: "right. first the rows, then the piles."

#### `2-06-count-some-rows.js`

- **Reader gets:** CASE inside SUM counts only some rows of a group, so the total stays next to the part.
- **Caption:** "bao asks how often guests cancel. an needs two counts from the same pile."
- **People:** bao (left, unsure), an (right, happy).
- **Draw:** an editor window with the SQL of block 2-06 and the result table (2 rows). Beside it the pile of listing 6, `Riverside Apartment`: 7 cards, 3 of them marked `cancelled` with a 1 on them, 4 with a 0. Under the pile: "3 of 7 = 42.9%". A small grey box with a cross: "WHERE status = 'cancelled' first? then every booking left is cancelled: 100%".
- **Accent:** violet behind `3` in the result row of listing 6. No blue.
- **Bubbles:**
  - bao: "what goes wrong at the Riverside Apartment?"
  - an: "3 of 7 bookings were cancelled."

#### `2-07-inner-join.js`

- **Reader gets:** a join puts two rows side by side when the key matches, and an inner join keeps only the rows that match.
- **Caption:** "booking 44 knows its guest only by number. a join follows the number to the name."
- **People:** an (left, `point`, happy), tuan (right, happy).
- **Draw:** three cards in a row: `bookings` with `id 44`, `user_id 5`, `listing_id 2`; `users` with `id 5`, `Emma Wilson`; `listings` with `id 2`, `Lakeside Room`. Lines join `user_id 5` to `id 5` and `listing_id 2` to `id 2`. Below: an editor window with the SQL of block 2-07 and the one-row result. Label at `AS b`: "a short name for the table"; at `ON`: "which rows belong together". Grey note: "no match, no row. that is an INNER JOIN".
- **Accent:** violet behind the result row. No blue.
- **Bubbles:**
  - an: "so user 5 is Emma Wilson."
  - tuan: "join the foreign key to the id it points at."

#### `2-08-left-join.js`

- **Reader gets:** a LEFT JOIN keeps every row of the first table and fills the other side with NULL when nothing matches.
- **Caption:** "linh opened two cities, but no homes there yet. a plain join would hide them. a LEFT JOIN keeps them."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** an editor window with the SQL of block 2-08 and the result with all 7 rows. Below a dashed line one more line and its result: "only the empty ones:" `WHERE l.id IS NULL`, then `Hai Phong`, `Sa Pa`. Label at `cities AS c`: "the left table: every row stays".
- **Accent:** violet behind the two rows with `NULL`. No blue.
- **Bubbles:**
  - linh: "are hai phong and sa pa in there?"
  - an: "yes. with nothing beside them."

#### `2-09-on-or-where.js`

- **Reader gets:** after a LEFT JOIN, a condition on the right table belongs in ON; in WHERE it removes the rows you wanted to keep.
- **Caption:** "every city, with its places above 90 dollars. one line moves, and six cities vanish."
- **People:** an (unsure, on the right half), tuan (neutral, on the right half).
- **Draw:** the tables take the left half of the page, one above the other, about 700px wide. First, headed by two lines, `ON l.city_id = c.id` and `  AND l.price_per_night > 90`: the 9 rows of block "2-09 in ON", tag "8 cities". Second, headed by two lines, `ON l.city_id = c.id` and `WHERE l.price_per_night > 90`: the 3 rows of block "2-09 in WHERE", tag "only 2 cities". Right half: a grey note "NULL > 90 is not true, so WHERE drops the row", then the two people.
- **Accent:** violet behind the word `WHERE` in the second heading. No blue.
- **Bubbles:**
  - an: "hanoi is gone? i only moved one line."
  - tuan: "ON picks the matches. WHERE throws rows away."

#### `2-10-linh-gets-an-answer.js`

- **Reader gets:** count the id of the right table, not the rows, and cities with nothing show an honest zero.
- **Caption:** "completed bookings per city, zeros included. linh has a first answer."
- **People:** linh (left, `wave`, happy), an (right, happy).
- **Draw:** an editor window with the SQL of block 2-10 and the result with all 8 rows. Small box beside the last two rows: "with COUNT(*) they would show 1: the empty city still has one row."
- **Accent:** violet behind the row `Hanoi`, `39`. A blue circle around the two zeros.
- **Bubbles:**
  - linh: "so hanoi is doing best!"
  - an: "it has the most completed bookings. that's all i know."

#### `2-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 2 in one place.
- **Caption:** same layout as 1-11, with "chapter 2".
- **People:** an (left, happy).
- **Draw:** five lines: "GROUP BY: one pile, one row"; "WHERE stops rows, HAVING stops groups"; "JOIN follows a key to another table"; "LEFT JOIN keeps rows with no match"; "to show a zero, count the id, not the row".
- **Accent:** violet behind "count the id". No blue.
- **Bubbles:**
  - an (`think:true`): "most bookings. but does it earn the most?"

### Chapter 3: steps, grain and time (stages 5 to 7)

#### `3-01-opener.js`

- **Reader gets:** chapter 3 is about splitting a question into steps, not counting twice, and not losing a day.
- **Caption:** `cChapter('chapter 3', 'steps, grain and time', 'now linh asks about money and months')`.
- **People:** none.
- **Draw:** three small doodles in a row: three stairs; one card with two identical shadows behind it; a calendar page `january` with one torn-off corner.
- **Accent:** no extra violet. The torn corner may be blue.
- **Bubbles:** none.

#### `3-02-a-query-in-a-query.js`

- **Reader gets:** a subquery in brackets runs as part of the bigger query and hands it a value, so you never type a number that can change.
- **Caption:** "which place costs the most? first find the highest price. then find who has it."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** left, a small card "step 1" with block "3-02 inner" and its answer `210.00`. An arrow carries `210.00` into a hole in the bigger query. Below, "both steps in one": an editor window with the SQL of block 3-02 and its one-row result. Label at the brackets: "a subquery: a query inside a query". Grey note: "the price changes? the query still works. a typed 210 would not."
- **Accent:** violet behind the inner query in brackets. The arrow is blue.
- **Bubbles:**
  - linh: "and if we open a palace tomorrow?"
  - an: "then the same query finds the palace."

#### `3-03-the-not-in-trap.js`

- **Reader gets:** NOT IN returns nothing at all when its list holds a NULL, so take the NULLs out first.
- **Caption:** "hoa wants to thank users who bring friends, and nudge the rest. who never referred anybody?"
- **People:** hoa (left, unsure), an (right, `think`).
- **Draw:** two editor windows. First: the SQL of block "3-03 trap", result "0 rows, no error". Second: the SQL of block "3-03 repaired", result the first three names, `...` and "30 rows". Between them a small drawing: the list from the subquery as a bag of numbers with one grey `NULL` among them, note "23 users came on their own: referred_by is NULL". Grey note: "is 9 different from an unknown number? nobody can say. so: no row". Under the second window in grey: "NOT EXISTS has no such trap".
- **Accent:** violet behind `WHERE referred_by IS NOT NULL`. A blue circle around `NULL` in the bag.
- **Bubbles:**
  - hoa: "zero? everybody brought a friend?"
  - an: "no. one NULL in the list, and nothing gets through."

#### `3-04-name-each-step.js`

- **Reader gets:** a CTE gives a step a name with WITH, so a long query reads from top to bottom like a recipe.
- **Caption:** "how many homes does a city have, on average? count first, then average. WITH names the first step."
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** an editor window with the SQL of block 3-04, with two brackets at the side: lines 1 to 5 "step 1: per_city", the last two lines "step 2: use it like a table". Right of it the two results as pictures: a small table `per_city` with the 6 rows of block 2-04 (`city_id`, `listings`), an arrow, and `avg_listings` `4.0`. Grey notes: "AVG(COUNT(*)) is an error: one step at a time" and "the name is gone after the ;". Under `4.0` in grey: "over the 6 cities that have homes".
- **Accent:** violet behind `per_city` in the first line. The arrow is blue.
- **Bubbles:**
  - an: "it reads like a recipe."
  - tuan: "and you can look at each step alone."

#### `3-05-one-row-per-what.js`

- **Reader gets:** the grain is what one row stands for: bookings has one row per booking, payments has one row per payment try.
- **Caption:** "before an adds up money, tuan asks one question: one row per what?"
- **People:** tuan (left, `point`), an (right, `think`).
- **Draw:** two tables. Top, `bookings`: the row of block "3-05 bookings" (columns `id`, `check_in`, `check_out`, `status` are enough), tag "one row per booking". Below, `payments`: the two rows of block "3-05 payments", tag "one row per payment try". Lines go from the one booking to both payments. Between them in grey: "4 nights x 35.00 = 140.00" and "42.00 + 98.00 = 140.00". Side note: "a booking can have 0, 1 or 2 payment rows. a failed try is a row too."
- **Accent:** violet behind the tag "one row per payment try". No blue.
- **Bubbles:**
  - tuan: "one booking. how many rows of payments?"
  - an: "two. a deposit, then the rest."

#### `3-06-three-guests-become-six.js`

- **Reader gets:** joining one row to many repeats it, so its numbers are added more than once and no error says so.
- **Caption:** "booking 36 has 3 guests and 2 payments. an joins the tables and adds up."
- **People:** linh (left, unsure), an (right, unsure).
- **Draw:** one card `booking 36, 3 guests` with two arrows to two payment cards `33.00` and `77.00`. Below: the joined table of block "3-06 rows", where `36` and `3` stand on both rows. Under it the sums of block "3-06 sum": `guests` 6 with a cross, `amount` 110.00 with a tick. Side box "the check, on the whole table": the result of block "3-06 check": `joined_rows` 321, `bookings` 215, and in grey "not equal? then rows repeat: a fan-out".
- **Accent:** violet behind the `6`. No blue.
- **Bubbles:**
  - linh: "three people booked. who are the other three?"
  - an: "the join copied the booking. so it copied the guests."

#### `3-07-first-one-row-each.js`

- **Reader gets:** to fix a fan-out, first add up the many side to one row per booking, then join.
- **Caption:** "the fix: squeeze the payments to one row per booking first. then join."
- **People:** an (left, happy), tuan (right, happy).
- **Draw:** an editor window with the SQL of block 3-07, bracket at the first six lines: "one row per booking". Beside or below it, two boxes for all completed bookings: "before: 474 guests" with a cross, "after: 372 guests" with a tick, and under both "27336.65 paid, both times". A tiny picture: two payment cards pressed together into one card `110.00`. Grey note: "SUM(DISTINCT guests) is no fix: it adds each different number once".
- **Accent:** violet behind "372 guests". No blue.
- **Bubbles:**
  - an: "102 guests who never existed."
  - tuan: "count before the join, and after it."

#### `3-08-one-word-two-numbers.js`

- **Reader gets:** revenue can mean paid money or paid plus pending, so give each number its own name and show both.
- **Caption:** "hoa counts paid money. bao counts pending money too. an puts both in one query, each with its own name."
- **People:** hoa (left, happy), an (middle, neutral), bao (right, happy).
- **Draw:** an editor window with the SQL of block 3-08 and its one-row result, drawn large: `paid_revenue` 31060.65 and `expected_revenue` 34085.00. A line from each number to its person: the first to hoa, the second to bao. Grey note under the table: "the company agreed: revenue means paid. failed and refunded payments count in neither."
- **Accent:** violet behind `31060.65`. No blue.
- **Bubbles:**
  - hoa: "money is money when it is paid."
  - bao: "mine is on its way."
  - an: "then yours is called expected."

#### `3-09-the-lost-day.js`

- **Reader gets:** a date without a time means midnight, so BETWEEN loses the last day; use >= the start and < the next start.
- **Caption:** "how many bookings in january? an's first answer is 45. two are missing."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** a timeline from `jan 1` to `feb 1`, with the last day drawn wide. Bar 1, `BETWEEN '2020-01-01' AND '2020-01-31'`, ends at the start of january 31, at "00:00", tag 45. Bar 2, `>= '2020-01-01' AND < '2020-02-01'`, reaches the start of february 1, tag 47. Two dots inside january 31: `84` at `14:29` and `85` at `14:45`, only under bar 2. Below: an editor window with the last three lines of block "3-09 safe", from `FROM` on.
- **Accent:** violet behind the two dots. A blue circle around `<` in the safe query.
- **Bubbles:**
  - linh: "january has 31 days, you know."
  - an: "my query stopped the moment january 31 began."

#### `3-10-the-day-that-is-not-there.js`

- **Reader gets:** GROUP BY shows only days that have rows; join from a calendar to show the empty days as zero.
- **Caption:** "nobody booked on january 2. so january 2 is not in the result at all."
- **People:** an (left, happy), tuan (right, neutral).
- **Draw:** two small bar charts side by side. "without a calendar": four bars, 2, 2, 2, 1, for jan 1, 3, 4, 5, standing close together. "with a calendar": five places, 2, 0, 2, 2, 1, for jan 1 to 5, with an empty place for jan 2. Under them an editor window with the SQL of block 3-10. Label at `generate_series`: "makes one row per day"; at `LEFT JOIN`: "every day stays"; at `COUNT(b.id)`: "no booking, 0".
- **Accent:** violet behind the empty place with the 0. No blue.
- **Bubbles:**
  - an: "a quiet day is an answer too."
  - tuan: "start from the calendar, not from the bookings."

#### `3-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 3 in one place.
- **Caption:** same layout as 1-11, with "chapter 3".
- **People:** an (left, happy).
- **Draw:** five lines: "WITH gives each step a name"; "NOT IN breaks on one NULL"; "ask first: one row per what?"; "rows grew after a join? find out why"; "a month is >= its start and < the next start".
- **Accent:** violet behind "one row per what?". No blue.
- **Bubbles:**
  - an (`think:true`): "the totals are right now. which city leads?"

### Chapter 4: look across, look inside (stages 8 and 9)

#### `4-01-opener.js`

- **Reader gets:** chapter 4 is about comparing a row with the rows around it, and seeing what the database does with a query.
- **Caption:** `cChapter('chapter 4', 'look across, look inside', 'one last report for linh')`.
- **People:** none.
- **Draw:** left, a small table with a rough window frame around three of its rows. Right, three empty boxes joined by lines, one above two, under a big magnifying glass (a circle and a handle).
- **Accent:** no extra violet. The magnifying glass may be blue.
- **Bubbles:** none.

#### `4-02-keep-the-rows.js`

- **Reader gets:** GROUP BY folds rows into one per group, while a window function with OVER keeps every row and writes the group's number beside it.
- **Caption:** "is this place expensive for its city? GROUP BY loses the places. OVER keeps them."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** top: the 2 rows of block "4-02 GROUP BY", tag "GROUP BY: 6 rows become 2". Below: the 6 rows of block "4-02 OVER", tag "OVER: 6 rows stay 6", with a thin line between city 5 and city 6. Between them two lines of SQL: `ROUND(AVG(price_per_night)` and `      OVER (PARTITION BY city_id), 2) AS city_avg`. Label at `PARTITION BY city_id`: "start again for each city". Grey note: "city 5 = Hue, city 6 = Da Lat".
- **Accent:** violet behind the column `city_avg` of the lower table. No blue.
- **Bubbles:**
  - linh: "is the Garden Villa Hue expensive for hue?"
  - an: "95, and the average there is 62. yes."

#### `4-03-ties.js`

- **Reader gets:** ROW_NUMBER, RANK and DENSE_RANK differ only in how they treat equal values.
- **Caption:** "two places in hoi an cost 38 dollars. three functions, three ways to number them."
- **People:** an (happy), tuan (neutral).
- **Draw:** the 4 rows of block 4-03 as a big table (44px) with the columns `title`, `price`, `row_number`, `rank`, `dense_rank`. Under each number column one grey line: "always different", "share, then skip", "share, no gap". Below, one line of SQL: `RANK() OVER (ORDER BY price_per_night DESC)`. Grey note: "ROW_NUMBER needs a tie-breaker: ORDER BY price_per_night DESC, id".
- **Accent:** violet behind the two rows at `38.00`. A blue circle around the `4` in the column `rank`.
- **Bubbles:**
  - an: "two at number 2, and nobody at number 3?"
  - tuan: "like a race. a tie takes two places."

#### `4-04-best-of-each.js`

- **Reader gets:** to pick the first of each group, number the rows inside each group, then keep number 1 in a second step.
- **Caption:** "hoa asks for the cheapest place in each city. number them, then keep number 1."
- **People:** hoa (left, happy), an (right, happy).
- **Draw:** an editor window with the SQL of block 4-04 and, below or beside it, the 6-row result. Bracket at the CTE: "step 1: number them, per city"; at the last four lines: "step 2: keep n = 1". Grey notes: "WHERE cannot see a window function, so it needs a second step" and "in DuckDB, Snowflake and BigQuery, QUALIFY does it in one step".
- **Accent:** violet behind `WHERE n = 1`. No blue.
- **Bubbles:**
  - hoa: "one cheap place per city, please."
  - an: "for the top three i change one line."

#### `4-05-running-total.js`

- **Reader gets:** SUM with ORDER BY inside OVER adds up everything from the first row to this one.
- **Caption:** "is it growing? an adds each month to all the months before it."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** a small box named `monthly` with the grey note "one row per month", and the function `date_trunc('month', created_at)` with "cuts 2020-01-31 14:29:00 down to 2020-01-01". Then the final `SELECT` of block 4-05 (the last four lines) and the 6-row result. Beside the result a staircase of six bars that grows: 38, 85, 128, 163, 197, 240. Label at `ORDER BY month` inside `OVER`: "this makes the total run".
- **Accent:** violet behind the last total, `240`. A blue circle around `ORDER BY month` inside `OVER`.
- **Bubbles:**
  - linh: "240 is all of them!"
  - an: "so the last row checks the whole query."

#### `4-06-the-row-before.js`

- **Reader gets:** LAG reads the value from the row before, so you can compare a month with the last one.
- **Caption:** "a total only goes up. to see a bad month, compare it with the month before."
- **People:** bao (left, unsure), an (right, neutral).
- **Draw:** one line of SQL: `LAG(bookings) OVER (ORDER BY month) AS previous`. Below it the 6 rows of block 4-06 as a large table. Slanted arrows go from each `bookings` cell to the `previous` cell one row lower. Note at the first row: "no row before: NULL". Below: "january: 100 x (47 - 38) / 38 = 23.7 percent more". Grey note: "divide by the old number".
- **Accent:** violet behind the `NULL`. One arrow, from 38 to the row of january, is blue; the others are grey.
- **Bubbles:**
  - bao: "february, march, april: down each time."
  - an: "and may went up again, from 34 to 43."

#### `4-07-read-the-plan.js`

- **Reader gets:** EXPLAIN shows the steps the database chose; read them from the bottom up and look at the row counts.
- **Caption:** "EXPLAIN shows what the database does with a query. the data starts at the bottom."
- **People:** tuan (left, `point` at the plan), an (right, `think`).
- **Draw:** small, at the top: an editor window with `EXPLAIN ANALYZE` in front of the SQL of block 4-07 (5 lines). Below, the plan as three boxes: bottom left `Table Scan`, `bookings`, `Filters: status = 'completed'`, `183 rows`; bottom right `Table Scan`, `listings`, `22 rows`; above both `Hash Join`, `listing_id = id`, `183 rows`. Two arrows point up. A big hand-drawn arrow at the side: "read up". Notes: "EXPLAIN only guesses: ~80 rows. EXPLAIN ANALYZE runs the query and counts: 183". Grey, small: "22 of 24 listings: no booking has a listing_id above 22, so DuckDB skips the rest".
- **Accent:** violet behind the `183 rows` of the `Hash Join`. The "read up" arrow is blue.
- **Bubbles:**
  - tuan: "compare the rows, not the seconds."
  - an: "183 go in, 183 come out. no fan-out."

#### `4-08-the-missing-join.js`

- **Reader gets:** a forgotten join condition pairs every row with every row, and the plan names it: Cross Product.
- **Caption:** "bao wants the 21 confirmed bookings with their city. an gets 168 rows."
- **People:** bao (left, unsure), an (right, `think`).
- **Draw:** an editor window with the SQL of block "4-08 broken". Below, its plan as three boxes (the small Projection box at the very top is left out): bottom left `Hash Join`, "bookings and listings", `21 rows`; bottom right `Table Scan`, `cities`, `8 rows`; above both `Cross Product`, `168 rows`; arrows point up. Next to it: "21 x 8 = 168". At the bottom the repair, two lines: `JOIN listings AS l ON l.id = b.listing_id` and `JOIN cities AS c ON c.id = l.city_id`, with a tick and "21 rows".
- **Accent:** violet behind `Cross Product`. A blue circle around `cities AS c` in the broken query.
- **Bubbles:**
  - bao: "every booking is in all eight cities?"
  - an: "i never said how cities connects."

#### `4-09-let-it-skip.js`

- **Reader gets:** a plain range on the stored column lets the database skip whole blocks of rows; a test on text made from it does not.
- **Caption:** "both queries find the 35 bookings of march. on a big table, only one of them can skip."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** two rows. Row 1: `WHERE strftime(created_at, '%Y-%m') = '2020-03'`; beside it four blocks of rows, every one opened and read, "turn every date into text, then test". Row 2: `WHERE created_at >= '2020-03-01'` and `  AND created_at < '2020-04-01'`; the same four blocks with the tags "jan", "feb", "mar", "apr", only "mar" opened, "each block knows its smallest and largest date". Label over the blocks: "a big table, in blocks". Grey note: "our 240 bookings fit in one block, so here nothing is skipped".
- **Accent:** violet behind the opened block "mar" in row 2. No blue.
- **Bubbles:**
  - tuan: "leave the column alone. compare it as it is."
  - an: "the same range that saved january 31."

#### `4-10-the-report.js`

- **Reader gets:** a real report is small steps put together, and which city is best depends on what you count.
- **Caption:** "linh's question again: which city is doing best? an uses everything at once."
- **People:** linh (left, happy), an (right, `wave`, happy).
- **Draw:** three parts joined by arrows, the two boxes side by side: `paid_per_booking` "one row per booking, so no booking counts twice"; `per_city` "LEFT JOIN from cities, so all 8 stay"; then an editor window with the last five lines of block 4-10, from `SELECT city, bookings, paid_revenue,` on. Below, the full result, 8 rows. Side notes in grey: at `bookings` "without the cancelled ones"; at the two 7s "equal, so they share a rank".
- **Accent:** violet behind the row of `Da Nang`. A blue circle around the `43` of `Hanoi`.
- **Bubbles:**
  - linh: "hanoi has more bookings, but da nang earns more?"
  - an: "yes. so tell me which best you mean."

#### `4-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 4 in one place.
- **Caption:** same layout as 1-11, with "chapter 4".
- **People:** an (left, happy).
- **Draw:** five lines: "OVER adds a column and keeps the rows"; "RANK shares a place, ROW_NUMBER never does"; "LAG looks at the row before"; "read a plan from the bottom up"; "Cross Product? a join condition is missing".
- **Accent:** violet behind "from the bottom up". No blue.
- **Bubbles:**
  - an (`think:true`): "it runs. and now i know why it's right."

### Epilogue

#### `5-01-one-row-per-what.js`

- **Reader gets:** five habits catch most wrong numbers, and an now asks them of everyone else.
- **Caption:** "epilogue: hoa brings a number that looks too good"
- **People:** hoa (left, happy, holding a paper; draw the paper beside the hand), an (right, happy), tuan far right and smaller, happy.
- **Draw:** hoa's paper with one line, "474 guests stayed with us!". Behind or above the people, a big list on a board, headed "five habits": "1  one row per what?"; "2  count before and after a join"; "3  what does NULL do here?"; "4  >= the start, < the next start"; "5  break the ties".
- **Accent:** violet behind the first habit. No blue.
- **Bubbles:**
  - hoa: "474 guests! can i post it?"
  - an: "one row per what? let's count again."
  - tuan (`think:true`): "372. i remember that one."

#### `5-02-the-end.js`

- **Reader gets:** the story is over, and the free course is where you write these queries yourself.
- **Caption:** "the end" by hand at about 130px, then "reading a query is not enough. write one." at 56px.
- **People:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, all happy, an `wave`. Names under the feet.
- **Draw:** a terminal window with three lines: `$ cd ~/learn_sql`, `$ source .venv/bin/activate`, `$ sql-learn`. Under it, 50px: "the course: SQL", then `https://marklearndata.com/courses/#sql` on its own line, then in grey, two lines of 38px: "10 stages, 36 exercises, the same five tables." and "free, on mac and windows (WSL). the page shows how to install it."
- **Accent:** violet behind the web address. No blue.
- **Bubbles:** none.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble, a window or a table cell, bubbles overlapping
faces or each other, a tail pointing at the wrong person, labels on the wrong person, wrong or
inconsistent data. Compare every query and every row with this brief, character by character: quotes,
commas, brackets, `<` or `<=`, underscores, numbers. Check that every `NULL` is written as `NULL`. Count the
violet swipes (one at most) and blue marks (one at most). Re-render until clean (usually two passes).
