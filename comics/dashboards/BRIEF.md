# Comic brief: "dashboards and metrics, drawn"

A 48-page comic for the course "Dashboards and metrics". It is one comic in a series. The first one,
"the analytics stack, drawn", lives in `comics/analytics-stack/`. This one keeps its format, its
cast and its company.

The format is a picture-book comic: portrait pages, one panel per page, a big narration line at the
top, stick people talking in speech bubbles, lots of white space, one beat per page. The drawing
style is Mark's own (the `draw-like-me` kit): ink on white, rough.js, Architects Daughter
handwriting, a violet highlighter and one blue accent.

You do not need to read the course. Everything a page shows is in this file. The numbers were
queried from the course's practice database, and the code was run with the course's versions: Streamlit 1.69.0,
DuckDB 2.0.1, Altair 6.4.0, pandas 3.1.2. Copy numbers and code exactly, do not improvise.

## Files

- Page scripts: `comics/dashboards/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/dashboards/src/2-06-guardrail.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
  Use exactly the file names in the page list.
- Each script writes `comics/dashboards/images/<same name>.png`. The PDF binds the PNGs in file-name
  order, so `images/` must hold only pages.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/dashboards/images/2-06-guardrail.png
// kit: tools/comic-kit.js
// Reader gets: <the sentence from the page list>
```

- Render only your own files, from the repo root, with Node 22 (the default `node` is 18, which
  Playwright refuses):

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/dashboards/src/2-*.js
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
   table or chart, `s` 0.5 to 0.55 and `gy` about 1880 is fine.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case. Code, table and column names, metric labels and anything a
   page or a terminal prints keep their real casing. Smallest text 38px. Captions 60 to 70px, bubbles
   44 to 52px, code 38 to 46px.
6. Real data on screens and papers: draw the rows, numbers and code. They must match this brief.
7. One violet `highlight()` per page at most, behind the data that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). Chapter
   openers already use the violet swipe inside `cChapter`, so add no other there.
8. No logos: write a tool name by hand in a rough box.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is exactly 11 pages: an opener page (`cChapter`, then a small doodle), 9 story pages,
    and a last page "what an learned" that recaps the chapter in 5 short lines.

Extra rules for this comic, because most pages show tables, charts or code:

11. The handwriting font is not monospaced. Draw every table with one fixed x per column and its own
    `text()` call per cell. Numbers are right-aligned (`anchor` `'end'`). Never copy a database's box
    characters, and never line columns up with spaces.
12. At 38px a line of 62 characters is about 1200px wide. The code in this brief is already broken
    into short lines: keep those breaks and the indentation.
13. In a terminal, `$ ` stands in front of what a person types. Lines without `$` are output.
14. Charts are real charts. Compute bar lengths and point heights from the numbers in this brief, in
    the page script. Every bar starts at zero, except the deliberately wrong bars on 2-08.
15. There is no green or red ink. Where Streamlit colours something, write the word "green" or
    "red" in grey beside it. Draw ticks, crosses and up or down arrows with `line` and `curve`.
16. Money is US dollars. On a drawn web page write `$1,200,000`, in a table 1,200,000, in speech 1.20M.
    Where the page list spells out 1.20M or 1.35M, draw exactly that (the two old dashboards look as
    they did in the first comic).
17. Code uses straight quotes (`'` and `"`). Bubbles and captions may use `\u2019`. In JS strings,
    escape backslashes and the inner quotes of code.
18. `an`, `tuan` and the others are lowercase in captions and bubbles. Never write "he" or "she" for an.
    On a drawn web page or in a definition file, An and Hoa keep their capital, as in the course.
19. Do not name or draw any company, tool or repo that is not in this brief.

## Story

**When.** Early April 2026. The first comic told this moment in a few pages: hoa said march revenue was
1.20M, bao said 1.35M, and an put one definition in a shared place. This comic is the close-up. It
goes back to that week and shows how an really did it, query by query, and what came after: a page
that linh can open without asking an. Do not present the 1.20M and 1.35M as a new, second argument.

**The cast.** All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | In this comic |
| --- | --- | --- |
| an | analyst | The main character. Learns every idea on the page. |
| linh | founder | Asks the questions: which number, why did it fall, can i see it myself? Not technical. |
| hoa | marketing lead | Counts revenue as paid bookings. Runs the social campaigns. |
| bao | sales lead | Counts revenue as paid + pending bookings, until the team agrees on paid only. |
| tuan | engineer | Knows how data loads and breaks. Short, dry sentences. |

**The arc.** Each chapter stands alone, and each picks up where the last one ended.

1. *one number, one meaning* (course stages 0 to 2). linh hears two revenues for march. an finds the
   gap, writes one definition, and learns to query it without the usual mistakes.
2. *why did it move?* (stages 3 and 4). The number is right, and linh asks why february fell. an breaks
   revenue into a tree, finds the branch that moved, and learns to draw it honestly.
3. *a page linh can open* (stages 5 and 6). linh wants the charts without waiting for an. an
   builds a Streamlit page with a filter, a cache and a row of key numbers.
4. *keep it trusted* (stages 7 to 9). People now decide with the page. an tests it, shows how fresh it is,
   names owners, and helps linh judge a BI tool.

Epilogue: two days later an is away and a load has stopped. The page itself tells linh that the
data is old.

**Left out on purpose** (the course covers it): choosing the booking date over the payment date or the stay date,
`AS` before the alias `day`, locks on the DuckDB file, `st.cache_resource`, charts with two y axes.

## Sample data

This is the course's practice database, `data/homestay.duckdb`. DuckDB keeps a whole database in one
file, with no server. an's copy ends on 2026-03-31.

Do not use these numbers from the first comic: row 44 (user 5, listing 2), 100M rows, 10,000 a day,
310,000 bookings a month. They belong to the app's own database, not to this file.

### Block A: the three tables

| Table | One row is | Columns | Rows |
| --- | --- | --- | --- |
| `fct_bookings` | one booking | `booking_id user_id listing_id created_at channel status nights amount` | 38,305 |
| `fct_visits` | one channel on one day | `visit_date channel visits` | 1,820 |
| `dim_listings` | one homestay | `listing_id listing_name city price_per_night` | 120 |

First rows of `fct_bookings`:

| booking_id | user_id | listing_id | created_at | channel | status | nights | amount |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 1509 | 48 | 2025-01-01 | direct | paid | 4 | 600 |
| 2 | 2587 | 78 | 2025-01-01 | direct | paid | 1 | 180 |
| 3 | 349 | 81 | 2025-01-01 | direct | paid | 5 | 1150 |

First rows of `fct_visits`: 2025-01-01 with direct 141, partner 59, search 401, social 366.

`amount` is in whole US dollars. The channels are direct, search, social and partner. The statuses are
`paid` (the money arrived), `pending` (booked, not paid yet) and `cancelled` (called off).

### Block B: march 2026 by status

| status | bookings | amount | hoa counts it | bao counts it |
| --- | --- | --- | --- | --- |
| paid | 2,779 | 1,200,000 | yes | yes |
| pending | 410 | 150,000 | no | yes |
| cancelled | 248 | 104,630 | no | no |

1,200,000 + 150,000 = 1,350,000. All bookings of march: 3,437.

### Block C: the two queries

hoa, marketing, 1,200,000:

```sql
SELECT sum(amount) AS revenue
FROM fct_bookings
WHERE status = 'paid'
  AND created_at BETWEEN DATE '2026-03-01'
                     AND DATE '2026-03-31';
```

bao, sales, 1,350,000. Only one line differs: `WHERE status IN ('paid', 'pending')`.

### Block D: the definition card, `metric_spec.yml`

```yaml
name: paid_revenue
description: Sum of amount for paid bookings, by booking
  date. Pending and cancelled bookings are left out.
expression: sum(amount)
table: fct_bookings
filter: status = 'paid'
time_column: created_at
unit: USD
owner: An
```

### Block E: the shared view

```sql
CREATE OR REPLACE VIEW metric_daily_revenue AS
SELECT created_at AS day, city, sum(amount) AS revenue
FROM fct_bookings
JOIN dim_listings USING (listing_id)
WHERE status = 'paid'
GROUP BY day, city;
```

Reading it for march gives 1,200,000:

```sql
SELECT sum(revenue) AS revenue
FROM metric_daily_revenue
WHERE day BETWEEN DATE '2026-03-01' AND DATE '2026-03-31';
```

### Block F: average booking value, october to december 2025

| city | paid bookings | revenue | average booking value |
| --- | --- | --- | --- |
| Hanoi | 2,639 | 1,193,820 | 452.38 |
| Da Nang | 2,009 | 942,210 | 468.99 |
| Ho Chi Minh City | 1,690 | 771,270 | 456.37 |
| Hoi An | 909 | 361,770 | 397.99 |
| Da Lat | 582 | 262,560 | 451.13 |
| Hue | 134 | 61,800 | 461.19 |
| total | 7,963 | 3,593,430 | |

`avg(revenue / paid_bookings)` over the six cities gives 448.01 (wrong).
`sum(revenue) / sum(paid_bookings)` gives 451.27 (right).

### Block G: active guests, first quarter of 2026

An active guest is a `user_id` with at least one paid booking in the period.

January 2,064, february 1,667, march 1,989. The three added up: 5,720 (wrong for the quarter).
`count(DISTINCT user_id)` over the whole quarter: 3,906 (right).
Guest 35 has paid bookings in january and in march, none in february.

### Block H: the fan-out, partner channel on 2025-12-12

`fct_visits` has one row: 141 visits. `fct_bookings` has 10 paid bookings. Joined directly, the 141 is
repeated 10 times and `sum(visits)` gives 1,410. Grouped first, one row meets one row:
141 visits, 10 paid bookings.

The grouping step:

```sql
WITH paid AS (
  SELECT created_at, channel, count(*) AS paid_bookings
  FROM fct_bookings
  WHERE status = 'paid'
  GROUP BY created_at, channel
)
```

### Block I: paid revenue by month

| month | revenue | month | revenue | month | revenue |
| --- | --- | --- | --- | --- | --- |
| 2025-01 | 758,840 | 2025-06 | 973,370 | 2025-11 | 1,193,310 |
| 2025-02 | 696,850 | 2025-07 | 1,005,310 | 2025-12 | 1,232,800 |
| 2025-03 | 847,760 | 2025-08 | 1,106,140 | 2026-01 | 1,333,160 |
| 2025-04 | 856,810 | 2025-09 | 1,093,260 | 2026-02 | 1,020,600 |
| 2025-05 | 926,660 | 2025-10 | 1,167,320 | 2026-03 | 1,200,000 |

March against february: +17.6%. February against january: -23.4%.
Per day: february 1,020,600 / 28 = 36,450, march 1,200,000 / 31 = 38,710, so +6.2%.

### Block J: missing days

Paid bookings from partner sites: 2026-01-04 has 10, 2026-01-06 has 10, and 2026-01-05 has no row at all.
With the list of days:

```sql
WITH days AS (
  SELECT unnest(generate_series(DATE '2026-01-04',
    DATE '2026-01-06', INTERVAL 1 DAY))::DATE AS day
)
SELECT days.day, count(b.booking_id) AS paid_bookings
FROM days
LEFT JOIN fct_bookings AS b
  ON b.created_at = days.day
  AND b.channel = 'partner' AND b.status = 'paid'
GROUP BY days.day
ORDER BY days.day;
```

The result: 2026-01-04 has 10, 2026-01-05 has 0, 2026-01-06 has 10. (Partner sites send no traffic on
mondays, and 2026-01-05 is a monday.)

### Block K: the metric tree, january to february 2026

revenue = visits × conversion × average booking value.
Conversion is paid bookings divided by visits. Average booking value is paid revenue divided by paid bookings.

| branch | january | february | change |
| --- | --- | --- | --- |
| visits | 63,779 | 59,164 | -7.2% |
| conversion | 4.62% | 3.83% | -17.0% |
| average booking value | 452.38 | 450.00 | -0.5% |
| paid revenue | 1,333,160 | 1,020,600 | -23.4% |

Paid bookings: january 2,947, february 2,268.

Conversion by channel:

| channel | january | february | change |
| --- | --- | --- | --- |
| social | 3.26% | 1.30% | -60.1% |
| partner | 8.06% | 7.79% | -3.3% |
| direct | 7.27% | 7.16% | -1.6% |
| search | 4.49% | 4.48% | -0.3% |

Social in detail: january 24,387 visits and 794 paid bookings, february 22,657 visits and 294 paid
bookings. The data does not say why. No page may invent a cause.

### Block L: the guardrail

Cancellation rate = cancelled bookings / all bookings (paid, pending and cancelled). The team's limit is 8%.

| month | cancelled | all bookings | rate |
| --- | --- | --- | --- |
| 2026-01 | 254 | 3,273 | 7.8% |
| 2026-02 | 222 | 2,538 | 8.7% |
| 2026-03 | 248 | 3,437 | 7.2% |

The wrong denominator for march: 248 / 2,779 paid bookings = 8.9%, a false alarm.

### Block M: march 2026 by city (paid)

| city | revenue | paid bookings |
| --- | --- | --- |
| Hanoi | 394,020 | 904 |
| Da Nang | 316,520 | 709 |
| Ho Chi Minh City | 262,941 | 598 |
| Hoi An | 120,358 | 319 |
| Da Lat | 85,143 | 201 |
| Hue | 21,018 | 48 |
| total | 1,200,000 | 2,779 |

Average booking value of march: 1,200,000 / 2,779 = 432 (rounded).

### Block N: paid revenue by month and channel, in thousands of dollars (rounded)

| month | social | direct | search | partner |
| --- | --- | --- | --- | --- |
| 2025-10 | 310 | 274 | 481 | 102 |
| 2025-11 | 315 | 276 | 487 | 116 |
| 2025-12 | 324 | 293 | 504 | 112 |
| 2026-01 | 351 | 313 | 548 | 121 |
| 2026-02 | 138 | 276 | 497 | 109 |
| 2026-03 | 313 | 275 | 501 | 112 |

### Block O: the first page, `homestay_page.py`

```python
import duckdb
import streamlit as st

DB = "data/homestay.duckdb"

with duckdb.connect(DB, read_only=True) as con:
    sql = "SELECT count(*) FROM dim_listings"
    listings = con.execute(sql).fetchone()[0]

st.title("Homestay")
st.metric("Listings", listings)
```

`$ streamlit run homestay_page.py` prints, among other lines, `Local URL: http://localhost:8501`. The page shows the
title "Homestay", the small label "Listings" and the big number 120.

### Block P: the revenue page, `revenue_app.py`

```python
import duckdb
import streamlit as st

DB = "data/homestay.duckdb"
SQL = """
SELECT sum(amount)
FROM fct_bookings
JOIN dim_listings USING (listing_id)
WHERE status = 'paid' AND city = ?
  AND created_at BETWEEN DATE '2026-03-01'
                     AND DATE '2026-03-31'
"""

@st.cache_data(ttl=600)
def load_revenue(city):
    print(f"asking DuckDB for {city}")
    with duckdb.connect(DB, read_only=True) as con:
        return con.execute(SQL, [city]).fetchone()[0]

st.title("Paid revenue, March 2026")
city = st.selectbox("City", ["Hanoi", "Da Nang"], key="city")
revenue = load_revenue(city)
st.metric("Paid revenue", f"${revenue:,.0f}")
```

Hanoi shows `$394,020`, Da Nang shows `$316,520`. The page opens on Hanoi, the first choice.

### Block Q: the tiny test, `test_count.py`

Five bookings: 1 paid, 2 paid, 3 pending, 4 cancelled, 5 paid. Counted by hand, 3 are paid.

```python
import duckdb

def paid_bookings(con):
    sql = "SELECT count(*) FROM fct_bookings WHERE status = 'paid'"
    return con.execute(sql).fetchone()[0]

def test_paid_bookings():
    con = duckdb.connect()
    con.execute("CREATE TABLE fct_bookings (id INT, status TEXT)")
    con.execute("""INSERT INTO fct_bookings VALUES
        (1, 'paid'), (2, 'paid'), (3, 'pending'),
        (4, 'cancelled'), (5, 'paid')""")
    assert paid_bookings(con) == 3
```

`$ python -m pytest -q test_count.py` ends with `1 passed`. With the rule broken on purpose
(`status <> 'cancelled'`), the output has `E       assert 4 == 3` and `1 failed`.

### Block R: three bad days

`dash_daily_revenue` holds the daily totals that an old dashboard saved. Compared with the source:

| day | source | saved | what happened |
| --- | --- | --- | --- |
| 2026-01-20 | 41,280 | 82,560 | counted twice |
| 2026-02-14 | 41,660 | NULL | the load never ran |
| 2026-03-09 | 27,637 | 32,758 | pending counted too |

The query that finds them:

```sql
WITH source AS (
  SELECT created_at AS day, sum(amount) AS source_revenue
  FROM fct_bookings
  WHERE status = 'paid' AND created_at >= DATE '2026-01-01'
  GROUP BY day
)
SELECT s.day, s.source_revenue, d.revenue
FROM source AS s
LEFT JOIN dash_daily_revenue AS d ON d.day = s.day
WHERE s.source_revenue IS DISTINCT FROM d.revenue;
```

With `<>` instead of `IS DISTINCT FROM`, the row of 2026-02-14 is lost, because comparing with NULL gives NULL.

### Block S: the app test, `test_app.py`

```python
from streamlit.testing.v1 import AppTest

def test_da_nang():
    at = AppTest.from_file("revenue_app.py").run()
    at.selectbox(key="city").select("Da Nang").run()
    assert not at.exception
    assert at.metric[0].value == "$316,520"
```

Result: `1 passed`.

### Block T: freshness

```python
st.caption(f"Data through {data_through}")
age = (today - data_through).days
if age > 2:
    st.warning(f"The data is {age} days old.")
```

`data_through` is `max(created_at)` from `fct_bookings`: 2026-03-31. On 2026-04-01 the age is 1: no warning. On
2026-04-03 the age is 3, and the page says "The data is 3 days old."

### Block U: `metrics.yml`, the definitions the page reads

| label | description | owner |
| --- | --- | --- |
| Paid revenue | Sum of amount for bookings with status paid, by booking date. Pending and cancelled bookings are left out. | An |
| Paid bookings | Number of bookings with status paid, by booking date. | An |
| Average booking value | Paid revenue divided by paid bookings for the same period. | Hoa |

### Block V: the dashboard catalog

| title | owner | views in 90 days | action |
| --- | --- | --- | --- |
| Bookings by hour | NULL | 0 | retire |
| City ranking | hoa | 85 | keep |
| Weekly bookings | bao | 12 | keep |
| Marketing channels | NULL | 3 | find owner |
| Nights per stay | an | 240 | keep |
| Host payouts | NULL | 85 | find owner |
| Guest growth | hoa | 12 | keep |
| Weekend demand | bao | 3 | keep |
| Cancellations | NULL | 240 | find owner |
| Partner report | an | 0 | retire |

The rule: 0 views means retire. Otherwise, no owner means find owner. Otherwise keep.

### Block W: the tool trial

The four names are made up. Each score is 0 to 3.

| question | weight | Harbor | Pebble | Lotus | Bamboo |
| --- | --- | --- | --- | --- | --- |
| speaks SQL | 2 | 3 | 3 | 1 | 2 |
| data stays in the warehouse | 1 | 3 | 3 | 3 | 1 |
| our team can run it | 2 | 2 | 3 | 2 | 3 |
| modeling layer (must-have) | 2 | 3 | 0 | 3 | 2 |
| fits ELT | 1 | 3 | 3 | 2 | 1 |
| total (score × weight) | | 22 | 18 | 17 | 16 |

Pebble is out: it scored 0 on the must-have.

## Page list

Every page has the fields below. "People" gives the order from left to right. "Accent" names the
only violet highlight and the only blue mark. "No blue" means no blue on that page.

### Front matter

#### `0-01-cover.js`

- **Reader gets:** this is a comic about turning a table into a dashboard that people trust.
- **Caption:** "dashboards and metrics, drawn" by hand at about 120px, then "from a table to a number people trust" at 56px in grey.
- **People:** an (`point` at the big number, happy).
- **Draw:** left, a small paper table headed `fct_bookings` with rows 1 to 3 of block A, columns booking_id, status, amount only. A long path leads from it past six small signs: "definition", "query", "chart", "app", "test", "owner". It ends at a browser window titled "Homestay revenue" with the label "Paid revenue" and `$1,200,000`. At the bottom, in grey: "a comic in the marklearndata.com series".
- **Accent:** violet behind `$1,200,000`. The path arrow may be blue.
- **Bubbles:** none.

#### `0-02-cast.js`

- **Reader gets:** who is in the story, and what the four chapters teach.
- **Caption:** "the same homestay booking app in hanoi. one number everyone argues about."
- **People:** an, linh, hoa, bao, tuan in one row, `s` about 0.55, x at 170, 460, 750, 1040, 1330. Under each: name, role in grey, and one grey line (38px): an / analyst / "finds the answers"; linh / founder / "asks questions"; hoa / marketing lead / "counts paid"; bao / sales lead / "counts pending too"; tuan / engineer / "built the app".
- **Draw:** below the row, a contents box with four lines: "1  one number, one meaning", "2  why did it move?", "3  a page linh can open", "4  keep it trusted".
- **Accent:** violet behind the contents line of chapter 1. No blue.
- **Bubbles:**
  - linh: "how much did we earn in march?"
  - an (`think:true`): "that sounds like an easy question."

### Chapter 1: one number, one meaning (stages 0 to 2)

#### `1-01-opener.js`

- **Reader gets:** chapter 1 is about giving a metric one meaning and querying it without mistakes.
- **Caption:** `cChapter('chapter 1', 'one number, one meaning', 'the day of the two revenues, up close')`.
- **People:** none.
- **Draw:** two small browser windows side by side, both titled "revenue, march", one with 1.20M and one with 1.35M, and a big hand-drawn question mark between them.
- **Accent:** no extra violet. No blue.
- **Bubbles:** none.

#### `1-02-one-row-is-one-what.js`

- **Reader gets:** the grain of a table is what one row stands for, and you must know it before you count or add.
- **Caption:** "before counting anything, an asks each table: one row is one what?"
- **People:** tuan (left, neutral), an (right, `think`).
- **Draw:** three papers from block A. `fct_bookings` with columns booking_id, created_at, status, amount and rows 1 to 3, label "one row = one booking". `fct_visits` with its three columns and the four rows of 2025-01-01, label "one row = one channel on one day". `dim_listings`, only the four column names, label "one row = one homestay". Grey notes: "fct_ = events you count and add", "dim_ = things you filter and group by".
- **Accent:** violet behind "one channel on one day". No blue.
- **Bubbles:**
  - an: "so counting rows in fct_visits does not count visits."
  - tuan: "right. add up the visits column."

#### `1-03-find-the-gap.js`

- **Reader gets:** two correct queries gave two revenues because one of them also counts pending bookings.
- **Caption:** "hoa says 1.20M. bao says 1.35M. an lists the rows behind both numbers."
- **People:** hoa (left, neutral), an (middle, happy), bao (right, neutral).
- **Draw:** at the top, two small query slips with only the line that differs: hoa `WHERE status = 'paid'`, bao `WHERE status IN ('paid', 'pending')`. Below, a table with the columns status, amount, hoa, bao and the three rows of block B: paid 1,200,000 tick tick; pending 150,000 cross tick; cancelled 104,630 cross cross. Under it: "1,200,000 + 150,000 = 1,350,000". Grey note: "same name, two rules = metric drift".
- **Accent:** violet behind the pending row. No blue.
- **Bubbles:**
  - an: "nobody added wrong. you count different rows."
  - bao: "pending money is still money, no?"

#### `1-04-the-definition-card.js`

- **Reader gets:** a metric definition has a name and seven parts, so two people cannot read it in two ways.
- **Caption:** "the team agrees: revenue means paid. an writes down every part of it."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** an editor window titled `metric_spec.yml` with block D. On the right of the lines, small grey notes: expression "what do you add up?", table "from where?", filter "which rows count?", time_column "which date?", unit "measured in what?", owner "who do you ask?". Keep the description on two lines as in block D.
- **Accent:** violet behind `filter: status = 'paid'`. No blue.
- **Bubbles:**
  - linh: "why is there a name on it?"
  - an: "so you know who to ask."

#### `1-05-one-view-for-everyone.js`

- **Reader gets:** a view is a saved query with a name, so every dashboard can read the same rule from one place.
- **Caption:** "a card can be forgotten. so an puts the rule into the database, as a view."
- **People:** hoa (left, happy), an (middle, `wave`, happy), bao (right, happy).
- **Draw:** an editor with the first SQL of block E (six lines). Two arrows go down from it to two small browser windows, "marketing" and "sales", each with "revenue, march" and 1.20M. Grey note: "a view stores the SQL, not the rows. it always reads the current data."
- **Accent:** violet behind `WHERE status = 'paid'` in the view. No blue.
- **Bubbles:**
  - bao: "1.20M. now mine says it too."
  - an: "change it here, and it changes everywhere."

#### `1-06-average-of-averages.js`

- **Reader gets:** never average averages; add up the top and the bottom of a ratio, then divide once.
- **Caption:** "how much is an average booking worth? an's first try treats every city the same."
- **People:** an (`think`, unsure).
- **Draw:** the table of block F with columns city, paid bookings, average booking value (six rows, no total row). Under it two boxes. Box 1, with a cross: `avg(revenue / paid_bookings)` = 448.01, grey "Hue, with 134 bookings, weighs as much as Hanoi, with 2,639". Box 2, with a tick: `sum(revenue) / sum(paid_bookings)` = 451.27, grey "add first, divide at the end". Small grey note: "can the bottom be 0? divide by nullif(y, 0)". Grey under the table: "october to december 2025, US dollars".
- **Accent:** violet behind 451.27. No blue.
- **Bubbles:**
  - an: "small cities were shouting as loud as big ones."

#### `1-07-count-the-guests-again.js`

- **Reader gets:** a distinct count cannot be added up over months, because the same guest would count more than once.
- **Caption:** "how many guests paid this quarter? adding three months counts some guests twice."
- **People:** hoa (left, neutral), an (right, happy).
- **Draw:** three boxes in a row: january 2,064, february 1,667, march 1,989. A small paper guest slip "user_id 35" lies in both the january and the march box, marked "same guest" in grey. Below: "2,064 + 1,667 + 1,989 = 5,720" with a cross, and `count(DISTINCT user_id)` over the whole quarter = 3,906 with a tick.
- **Accent:** violet behind 3,906. No blue.
- **Bubbles:**
  - hoa: "so we had 5,720 guests?"
  - an: "3,906. many of them came back."

#### `1-08-the-join-that-multiplied.js`

- **Reader gets:** joining two tables with different grains repeats rows, so group both to the same grain before the join.
- **Caption:** "141 visits turn into 1,410. the join repeated one row ten times."
- **People:** tuan (left, neutral), an (right, unsure).
- **Draw:** two halves, one above the other. Top, headed "join first" with a cross: one visits row "2025-12-12  partner  141", lines fanning out to a stack of 10 booking slips, and the joined paper with 141 on every row (draw 3 rows, then dots, then "10 rows"), result `sum(visits)` = 1,410. Bottom, headed "group first, then join" with a tick: the 10 slips collapse into one row "2025-12-12  partner  10 paid", joined to the one visits row, result "141 visits, 10 paid bookings". Label in the bottom half: `GROUP BY created_at, channel`. Grey note: "this is called a fan-out".
- **Accent:** violet behind 1,410. No blue.
- **Bubbles:**
  - an: "no error. just a wrong number."
  - tuan: "one row should meet one row."

#### `1-09-a-fair-comparison.js`

- **Reader gets:** a number needs something to compare with, and the two periods must be of the same length.
- **Caption:** "march is up 17.6% on february. but february is three days shorter."
- **People:** linh (left, happy), an (right, `think`).
- **Draw:** two bars side by side, february 1,020,600 and march 1,200,000, with "+17.6%" above. Below, the same months per day: "1,020,600 / 28 days = 36,450" and "1,200,000 / 31 days = 38,710", with "+6.2%". Grey notes: "change = (this - last) / last" and "in SQL, lag(revenue) OVER (ORDER BY month) reads the month before".
- **Accent:** violet behind "+6.2%". No blue.
- **Bubbles:**
  - linh: "17.6%! let's celebrate."
  - an: "a small cake. per day it is 6.2%."

#### `1-10-the-day-that-was-not-there.js`

- **Reader gets:** GROUP BY shows only days that have rows, so join to a full list of days to see the zeros.
- **Caption:** "a day with no bookings gets no row. a chart draws straight over it."
- **People:** an (happy).
- **Draw:** two small line charts side by side of paid bookings from partner sites, 4 to 6 january 2026. Left, "before": points only at jan 4 (10) and jan 6 (10), a straight line between them. Right, "after": 10, 0, 10, the line drops to zero on jan 5. Below, an editor with block J's SQL (all lines). Label at the `days` part: "a list of all days"; at `LEFT JOIN`: "keep every day".
- **Accent:** violet behind the 0 of jan 5 in the right chart. No blue.
- **Bubbles:**
  - an: "nothing happened. that is also news."

#### `1-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 1 in one place.
- **Caption:** small grey "chapter 1", then "what an learned" at about 90px, as in the first comic.
- **People:** an (left, happy).
- **Draw:** five lines, 50px, each with a rough bullet: "know what one row is before you count"; "one metric, one definition, one place"; "ratios: add first, divide at the end"; "distinct counts: count again, never add"; "compare equal periods, and show the zeros".
- **Accent:** violet behind "one definition". No blue.
- **Bubbles:**
  - an (`think:true`): "the number is right. next, linh will ask why."

### Chapter 2: why did it move? (stages 3 and 4)

#### `2-01-opener.js`

- **Reader gets:** chapter 2 is about finding which part of a number moved, and drawing it honestly.
- **Caption:** `cChapter('chapter 2', 'why did it move?', 'february lost 23.4%, and linh wants to know where')`.
- **People:** none.
- **Draw:** a line with three points: january 1,333,160, february 1,020,600, march 1,200,000, with the month names under them. A question mark hangs over the dip at february.
- **Accent:** no extra violet. A blue circle around the february point.
- **Bubbles:** none.

#### `2-02-three-branches.js`

- **Reader gets:** a metric tree splits a metric into parts that multiply back to it exactly.
- **Caption:** "a total cannot say why it moved. so an splits revenue into parts."
- **People:** linh (left, unsure), an (right, `point` at the tree).
- **Draw:** a tree. Top box: "paid revenue, january" 1,333,160. Three boxes under it joined with × signs: "visits" 63,779, "conversion" 4.62%, "average booking value" 452.38. Under each, in grey: "how many came", "paid bookings / visits", "paid revenue / paid bookings". Below the tree: "visits × (bookings / visits) × (revenue / bookings) = revenue". Grey note: "numbers are rounded here".
- **Accent:** violet behind the × line under the tree. No blue.
- **Bubbles:**
  - linh: "why did we earn less in february?"
  - an: "one of these three moved. let's look."

#### `2-03-which-branch-moved.js`

- **Reader gets:** compare the branches by relative change, because visits, shares and dollars are in different units.
- **Caption:** "visits, percent, dollars: three units. so an compares the change of each."
- **People:** an (happy).
- **Draw:** the table of block K (first table) with columns branch, january, february, change, four rows, a line above the paid revenue row. Beside each change, a bar pointing down whose length is the change (7.2, 17.0, 0.5, 23.4). Grey notes: "change = (new - old) / old" and "february also has 3 fewer days, so fewer visits is no surprise".
- **Accent:** violet behind "-17.0%". No blue.
- **Bubbles:**
  - an: "conversion fell most. follow that branch."

#### `2-04-split-the-branch.js`

- **Reader gets:** splitting the branch that moved by channel shows that social is where conversion fell.
- **Caption:** "conversion fell. but in which channel?"
- **People:** hoa (left, unsure), an (right, `point` at the social row).
- **Draw:** the "conversion -17.0%" box at the top, four lines down to four boxes: social 3.26% to 1.30%, partner 8.06% to 7.79%, direct 7.27% to 7.16%, search 4.49% to 4.48%. Under each, its change: -60.1%, -3.3%, -1.6%, -0.3%.
- **Accent:** violet behind "-60.1%". A blue arrow from the conversion box to the social box.
- **Bubbles:**
  - an: "three channels hardly moved. social fell off a cliff."
  - hoa: "social is mine. let me look."

#### `2-05-where-not-why.js`

- **Reader gets:** a tree shows where a number moved, not why; the why comes from people and other data.
- **Caption:** "the tree found the place. it cannot tell the reason."
- **People:** linh (left, neutral), an (middle, neutral), hoa (right, `think`).
- **Draw:** a paper map with a cross marked "social, february". Next to it two rows of social numbers: january 24,387 visits, 794 paid bookings; february 22,657 visits, 294 paid bookings. Two columns under it: "what the tree knows": "where: social", "when: february", "what: visitors came, few booked"; "what to ask next": "did the ads change?", "did the page change?", "did payments fail?" (all with question marks).
- **Accent:** violet behind "294". No blue.
- **Bubbles:**
  - linh: "so why did it happen?"
  - an: "the data says where. now we ask people."

#### `2-06-guardrail.js`

- **Reader gets:** a guardrail is a metric that must not get worse while you push another one.
- **Caption:** "bao wants to push bookings up. an adds one number that must stay under a line."
- **People:** bao (left, happy), an (right, neutral).
- **Draw:** left, a big upward arrow labelled "paid bookings: push this up". Right, a rail (a thick horizontal line) marked "limit 8%", with three points for the cancellation rate: january 7.8% just under it, february 8.7% above it, march 7.2% under it. Small box below: "march: 248 cancelled / 3,437 bookings = 7.2%" with a tick, and "248 / 2,779 paid = 8.9%, a false alarm" with a cross. Grey note: "write down what you divide by".
- **Accent:** violet behind the february point. The upward arrow is blue.
- **Bubbles:**
  - bao: "a big discount, and bookings go up!"
  - an: "and if they all cancel? we watch that too."

#### `2-07-the-question-picks-the-chart.js`

- **Reader gets:** say the question first, and the question picks the chart.
- **Caption:** "everyone wants a chart. an asks for the question first."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** a grid of six cards, three across and two down. Each has a small sketch of the chart, its name, and its question at 38px: line "how did revenue change each month?"; bar "which city earned the most?"; stacked bar "how did channels split each month?"; scatter "do pricier listings get fewer bookings?"; histogram "are most bookings small?"; single number "what is revenue this month?". For the single number draw 1.20M. The other sketches have no numbers.
- **Accent:** violet behind the name "line". No blue.
- **Bubbles:**
  - tuan: "no pie?"
  - an: "people compare lengths better than angles."

#### `2-08-bars-start-at-zero.js`

- **Reader gets:** a bar's length is its value, so an axis that does not start at zero lies.
- **Caption:** "same two cities, same numbers. one of these charts lies."
- **People:** bao (left, unsure), an (right, neutral).
- **Draw:** two vertical bar charts of Hanoi 394,020 and Da Nang 316,520, march 2026. Left, with a cross: the axis goes from 300,000 to 400,000, so the drawn bars are 94,020 and 16,520 high; under it "Hanoi looks 5.7 times as big". Right, with a tick: the axis goes from 0 to 400,000; under it "Hanoi is 1.24 times as big". Write the axis numbers. Grey note at the bottom: "a line may start above zero: there you read the slope".
- **Accent:** violet behind the 300,000 at the bottom of the left axis. No blue.
- **Bubbles:**
  - bao: "poor da nang. is it that bad?"
  - an: "no. look where the axis starts."

#### `2-09-sort-and-lay-flat.js`

- **Reader gets:** lay bars flat and sort them by value, so the names fit and the ranking is visible.
- **Caption:** "six cities in alphabetical order make the reader work. an sorts them."
- **People:** an (happy).
- **Draw:** left, small and in grey, "before": six flat bars in the order Da Lat, Da Nang, Hanoi, Ho Chi Minh City, Hoi An, Hue. An arrow to the big chart "after", titled "Paid revenue by city, March 2026", with flat bars in the order of block M, city names on the left, values at the bar ends, and the axis title "Paid revenue (USD)". Below, an editor with one line: `y=alt.Y("city:N", title=None, sort="-x")`. Grey note: "ORDER BY in the query does not sort the bars. the chart does its own sorting."
- **Accent:** violet behind `sort="-x"`. The arrow may be blue.
- **Bubbles:**
  - an: "hanoi first, hue last. no searching."

#### `2-10-one-color-one-message.js`

- **Reader gets:** give the one line that matters a strong color and draw the rest in light gray.
- **Caption:** "four channels, one story. so an gives a color to only one of them."
- **People:** hoa (left, happy), an (right, happy).
- **Draw:** a line chart titled "Paid revenue: social and the other channels", october 2025 to march 2026, from block N, y axis from 0 to 600 labelled "thousand USD". Social is a thick violet line (`VIOLET`), the other three are thin light gray lines (`#bbb`) with their names at the right end in grey. Label the social point of february: 138. Under the chart, code: `color=alt.when(alt.datum.channel == "social")`, then `.then(alt.value("#6d28d9"))`, then `.otherwise(alt.value("lightgray"))`. Grey note: "strong against gray also works for readers who cannot tell red from green".
- **Accent:** the violet line is this page's violet: use no `highlight()`. No blue.
- **Bubbles:**
  - hoa: "even from here i see it."
  - an: "one message per chart."

#### `2-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 2 in one place.
- **Caption:** same layout as 1-11, with "chapter 2".
- **People:** an (left, happy).
- **Draw:** five lines: "a tree splits a metric into parts that multiply back"; "follow the branch that moved most"; "a tree says where, not why"; "push one number, guard another"; "the question picks the chart, bars start at zero".
- **Accent:** violet behind "where, not why". No blue.
- **Bubbles:**
  - an (`think:true`): "good charts. all of them stuck on my laptop."

### Chapter 3: a page linh can open (stages 5 and 6)

#### `3-01-opener.js`

- **Reader gets:** chapter 3 is about turning a script into a web page that others can use on their own.
- **Caption:** `cChapter('chapter 3', 'a page linh can open', 'a python script becomes a web page')`.
- **People:** none.
- **Draw:** a small editor with a few scribbled lines and the title `revenue_app.py`, an arrow, and a browser window with a "City" dropdown and one big number `$394,020`.
- **Accent:** no extra violet. The arrow may be blue.
- **Bubbles:** none.

#### `3-02-a-script-is-a-page.js`

- **Reader gets:** Streamlit turns a python script into a web page, and each st. call draws one thing on it.
- **Caption:** "linh wants to see the numbers herself. an writes a short script, and streamlit makes it a page."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** left or top, an editor titled `homestay_page.py` with block O. A terminal: `$ streamlit run homestay_page.py`, then `Local URL: http://localhost:8501`. A browser window with the address `localhost:8501`, the title "Homestay", the label "Listings" and the big number 120. Thin lines join `st.title` to the title and `st.metric` to the number.
- **Accent:** violet behind `st.metric("Listings", listings)`. No blue.
- **Bubbles:**
  - linh: "you built a website?"
  - an: "i wrote a script. streamlit draws the page."

#### `3-03-from-the-top-again.js`

- **Reader gets:** when the reader changes a widget, Streamlit runs the whole script again from the first line.
- **Caption:** "linh picks another city. the whole script runs again, from line one."
- **People:** linh (left, `point` at the dropdown), an (right, neutral).
- **Draw:** a loop of four boxes with arrows: "1 the script runs, top to bottom", "2 the page appears: Hanoi `$394,020`", "3 linh picks Da Nang", "4 the script runs again: Da Nang `$316,520`". In the middle, the last four lines of block P (from `st.title` to `st.metric`). Grey notes: "a widget = a control on the page"; "nothing in a variable survives from run to run".
- **Accent:** violet behind "the script runs again". The arrow that returns to the top is blue.
- **Bubbles:**
  - linh: "i only clicked once."
  - an: "one click, one full run."

#### `3-04-the-question-mark.js`

- **Reader gets:** put a ? in the SQL where the value goes, and pass the value beside it.
- **Caption:** "the choice must reach the query. a question mark holds its place."
- **People:** an (`point` at the ?).
- **Draw:** top, the "City" dropdown with Da Nang chosen. Middle, an editor with the SQL of block P (the lines inside the triple quotes) and below it `con.execute(SQL, [city])`. An arrow carries the word Da Nang from the dropdown into the `?`. Bottom, the metric "Paid revenue" `$316,520`. Grey note: "want an 'All cities' choice? (? = 'All cities' OR city = ?), and pass the value twice".
- **Accent:** violet behind the `?`. The arrow is blue.
- **Bubbles:**
  - an: "the value travels next to the query, not inside it."

#### `3-05-never-glue-text-into-sql.js`

- **Reader gets:** never build SQL by gluing user text into it; one quote breaks it, and an attacker can change it.
- **Caption:** "an tries the short way: paste the city into the text. one name breaks it."
- **People:** tuan (left, neutral), an (right, unsure).
- **Draw:** two rows. Row 1, with a cross: `f"... WHERE city = '{city}'"`, the city `Vung Tau's Coast`, and what DuckDB receives: `WHERE city = 'Vung Tau's Coast'` with the part after `Tau` drawn loose and crooked, then `Parser Error: unterminated string literal`. Row 2, with a tick: `WHERE city = ?` and beside it a closed envelope with `Vung Tau's Coast` inside, grey "always data, never SQL".
- **Accent:** violet behind `Parser Error`. A blue circle around the quote after `Tau` in row 1.
- **Bubbles:**
  - an: "one little quote did that?"
  - tuan: "and someone unfriendly could do much worse."

#### `3-06-half-a-date.js`

- **Reader gets:** a date range is picked in two clicks, so the script must wait until both dates are there.
- **Caption:** "a date range takes two clicks. between them, the script runs with only one date."
- **People:** bao (left, unsure), an (right, happy).
- **Draw:** three small page strips in a row. "click 1": the field "Booked between" with 2026-03-05 and an empty second place, and the message box "Choose a start and an end date." "click 2": both dates, 2026-03-05 and 2026-03-31. "then": the page goes on, drawn as grey lines. Below, an editor with: `if len(dates) != 2:` / `    st.info("Choose a start and an end date.")` / `    st.stop()` / `start, end = dates`. Label at `st.stop()`: "nothing below this line is drawn".
- **Accent:** violet behind `st.stop()`. No blue.
- **Bubbles:**
  - bao: "i clicked once and it broke yesterday."
  - an: "now it waits for your second click."

#### `3-07-do-not-ask-twice.js`

- **Reader gets:** a cache keeps an answer for a set time, so the same question does not reach the database twice.
- **Caption:** "every click asks the database again. a cache remembers the answer."
- **People:** tuan (left, happy), an (right, happy).
- **Draw:** left, the four runs as a list: "opens the page: Hanoi", "Da Nang", "Hanoi", "Da Nang". Middle, a box "cache" with a small clock "600 seconds". Right, a cylinder "DuckDB". The first two runs go through the box to the cylinder. The last two stop at the box and turn back. Below, a terminal with exactly two lines: `asking DuckDB for Hanoi`, `asking DuckDB for Da Nang`. An editor strip: `@st.cache_data(ttl=600)` / `def load_revenue(city):`. Grey notes: "ttl = how long an answer stays valid"; "all readers share this cache".
- **Accent:** violet behind `ttl=600`. No blue.
- **Bubbles:**
  - an: "four runs, two queries."
  - tuan: "in a cloud warehouse, that saves real money."

#### `3-08-top-to-bottom.js`

- **Reader gets:** people read from the top, so put three to five key numbers first, then trend, breakdown and detail.
- **Caption:** "hoa has ten seconds between two meetings. so the main numbers go on top."
- **People:** hoa (left, happy), an (right, `point` at the top band).
- **Draw:** a tall browser page "March 2026" in four bands, each with a grey label at the side. "1 key numbers": Paid revenue `$1,200,000`, Paid bookings `2,779`, Average booking value `$432`. "2 trend": a small line of block I. "3 breakdown": small flat bars of block M, sorted. "4 detail": a small table, only grey lines. Code strip under it: `revenue, bookings, value = st.columns(3)`. Grey note: "KPI = key performance indicator. three to five, no more."
- **Accent:** violet behind the band of key numbers. No blue.
- **Bubbles:**
  - hoa: "i got it before the coffee came."
  - an: "the details wait below."

#### `3-09-better-or-worse.js`

- **Reader gets:** a delta says whether a number got better, and for a metric where up is bad the colors must be swapped.
- **Caption:** "a number alone does not say if things are good. an adds the change since february."
- **People:** linh (left, happy), an (right, happy).
- **Draw:** two big metric cards. Card 1: "Paid revenue", `$1,200,000`, an up arrow and `+17.6%`, grey word "green". Card 2: "Cancellation rate", `7.2%`, a down arrow and `-1.5 pp`, grey word "green". Under card 2: `delta_color="inverse"` with the grey note "fewer cancellations is good news, so down is green". Box at the bottom: "pp = percentage points: 8.7% to 7.2% is 1.5 points down".
- **Accent:** violet behind `delta_color="inverse"`. No blue.
- **Bubbles:**
  - linh: "down, and green?"
  - an: "fewer cancellations. down is good here."

#### `3-10-parts-that-add-up.js`

- **Reader gets:** every part of a page must use the same filter and the same definition, so the parts add up to the total.
- **Caption:** "linh gets out a calculator. the bars must add up to the number on top."
- **People:** linh (left, `think`), an (right, happy).
- **Draw:** a browser page. Top: Month `2026-03`, Paid revenue `$1,200,000`. Below: six flat bars with the values of block M, a line under them and "= 1,200,000" with a tick. Beside it, smaller, with a cross: the same page where the bars also count pending bookings: top `$1,200,000`, bars "= 1,350,000". Label the good page "one filter, one definition, every query". Label the bad page "two rules on one page".
- **Accent:** violet behind "= 1,200,000" under the bars. No blue.
- **Bubbles:**
  - linh: "it adds up. to the dollar."
  - an: "same rule in every query. that is the trick."

#### `3-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 3 in one place.
- **Caption:** same layout as 1-11, with "chapter 3".
- **People:** an (left, happy).
- **Draw:** five lines: "each click runs the whole script again"; "values go in through ?, never glued into SQL"; "a cache saves the answer, ttl says how long"; "key numbers on top, each with a change"; "all parts of a page follow one rule".
- **Accent:** violet behind "one rule". No blue.
- **Bubbles:**
  - an (`think:true`): "people decide with this page now. what if it's wrong?"

### Chapter 4: keep it trusted (stages 7 to 9)

#### `4-01-opener.js`

- **Reader gets:** chapter 4 is about noticing a wrong number before the readers do.
- **Caption:** `cChapter('chapter 4', 'keep it trusted', 'a page can look fine and still be wrong')`.
- **People:** none.
- **Draw:** a neat browser page "Homestay revenue" with a small smiling chart, and a magnifying glass over its number. Inside the glass, a small crack.
- **Accent:** no extra violet. No blue.
- **Bubbles:** none.

#### `4-02-silent-failures.js`

- **Reader gets:** the worst dashboard failure is silent: the page loads, nothing complains, and the number is wrong.
- **Caption:** "a crash is easy to notice. a wrong number says nothing."
- **People:** tuan (left, neutral), an (right, unsure).
- **Draw:** four cards. "a join fans out": one slip becomes two, "too high". "a load never ran": a calendar row with one empty day, "a day is missing". "a definition changed in one place": two pages with different rules, "two numbers disagree". "an edge date is dropped": `<` written where `<=` was meant, "the last day is gone". Across the bottom: "error messages: 0".
- **Accent:** violet behind "error messages: 0". No blue.
- **Bubbles:**
  - an: "sql did exactly what i wrote."
  - tuan: "that is the scary part."

#### `4-03-five-rows-you-can-count.js`

- **Reader gets:** test a metric on a tiny table where you know the answer by hand, and check that a broken rule fails.
- **Caption:** "nobody can add up 38,305 bookings in their head. five are easy."
- **People:** an (happy).
- **Draw:** left, a paper table with the five rows of block Q (id, status) and three hand ticks next to the paid rows, "by hand: 3". Right, two results. `status = 'paid'` gives 3, tick, `1 passed`. `status <> 'cancelled'` gives 4, cross, `assert 4 == 3`, `1 failed`. Below, an editor strip with `assert paid_bookings(con) == 3`, and a terminal strip `$ python -m pytest -q test_count.py`. Grey note: "a good test fails when you break the code on purpose".
- **Accent:** violet behind `assert paid_bookings(con) == 3`. No blue.
- **Bubbles:**
  - an: "i broke it on purpose, and the test shouted. good."

#### `4-04-three-bad-days.js`

- **Reader gets:** to reconcile is to compare saved numbers with the source, day by day, and list every day that differs.
- **Caption:** "an old dashboard saved its daily totals. an compares each day with the source."
- **People:** tuan (left, `think`), an (right, `point` at the table).
- **Draw:** the table of block R: day, source, saved, and in grey what happened. Write NULL for the missing value. Below, the last line of its query: `WHERE s.source_revenue IS DISTINCT FROM d.revenue;`. Beside it a small comparison: `41660 <> NULL` gives NULL, "row lost", cross; `41660 IS DISTINCT FROM NULL` gives true, "row found", tick.
- **Accent:** violet behind `IS DISTINCT FROM` in the query line. No blue.
- **Bubbles:**
  - an: "90 days, three of them wrong."
  - tuan: "february 14. the load never ran. sorry."

#### `4-05-a-robot-reader.js`

- **Reader gets:** AppTest runs the app without a browser, so a test can pick a city and read the number.
- **Caption:** "clicking through the page after every change gets boring. a test does it instead."
- **People:** an (happy).
- **Draw:** left, an editor titled `test_app.py` with block S. Right, a dashed page "revenue_app.py, in memory, no browser" with City and Paid revenue. Three numbered arrows from the test to the page: "1 run", "2 select Da Nang", "3 read `$316,520`". Terminal strip: `1 passed`. Grey notes: "without .run() after .select(), you still read the old page"; "it cannot see an ugly chart. look at the page too."
- **Accent:** violet behind `assert not at.exception`. Arrow 2 is blue.
- **Bubbles:**
  - an: "it clicks, it reads, it never gets bored."

#### `4-06-how-old-is-this.js`

- **Reader gets:** show the date of the newest data, not the time the job ran, and warn when it is too old.
- **Caption:** "linh asks the page: how new is this?"
- **People:** linh (left, neutral), an (right, happy).
- **Draw:** two note slips. "Updated at 05:10", with a cross, grey "a job ran. maybe it loaded nothing new." "Data through 2026-03-31", with a tick, grey "the newest booking on the page". Below, two small pages side by side: "on 1 april": caption "Data through 2026-03-31", no warning. "on 3 april, if nothing loads": the same caption and a warning box "The data is 3 days old." Between them: `if age > 2:`.
- **Accent:** violet behind "Data through 2026-03-31" on the slip. No blue.
- **Bubbles:**
  - linh: "and if i forget to look at the date?"
  - an: "after two days, the page warns you itself."

#### `4-07-what-it-means-and-who-to-ask.js`

- **Reader gets:** the page itself should say what each number means, who owns it, and when its rule changed.
- **Caption:** "an will not always be in the room. so the answers go on the page."
- **People:** bao (left, happy), hoa (right, happy).
- **Draw:** a big browser page "Homestay revenue". The metric "Paid bookings" `2,779` with a small `?` beside the label and an open tooltip: "Number of bookings with status paid, by booking date." An open box "Definitions": "Average booking value: Paid revenue divided by paid bookings for the same period. Owner: Hoa". An open box "What changed": "2026-04-01. Revenue. Old rule: paid and pending. New rule: paid only. March 2026 was 1.35M and is now 1.20M." Three labels at the side: "what does it mean?", "who do i ask?", "what changed?". Grey note: "the definitions come from one file, metrics.yml".
- **Accent:** violet behind "Owner: Hoa". No blue.
- **Bubbles:**
  - bao: "so that's where my 0.15M went."
  - hoa: "and questions about booking value come to me."

#### `4-08-retire-and-adopt.js`

- **Reader gets:** retire dashboards that nobody opens, and find one named owner for the ones people use.
- **Caption:** "ten dashboards. some have no readers, some have no owner."
- **People:** tuan (left, neutral), an (right, happy).
- **Draw:** the table of block V, all ten rows, at 38px: title, owner, views, action. Write NULL for a missing owner. The two "retire" rows are crossed out. Beside the table the rule as three short steps: "0 views? retire", "no owner? find owner", "else keep".
- **Accent:** violet behind the "Cancellations" row. No blue.
- **Bubbles:**
  - tuan: "240 views, and nobody owns it?"
  - an: "our own guardrail. i'll take it."

#### `4-09-five-questions.js`

- **Reader gets:** judge a BI tool with five questions about your team, and start by judging the app you have.
- **Caption:** "linh saw a shiny demo. should we buy a tool? an checks our own app first."
- **People:** linh (left, happy), an (right, neutral).
- **Draw:** a clipboard with two columns, question and "our streamlit app": "speaks SQL?" "yes, you can read every query"; "where does the data live?" "in our database, asked in place"; "who can run it?" "someone who writes python"; "a modeling layer?" "none of its own"; "ETL or ELT?" "fits ELT". Grey note under it: "modeling layer = a place where a metric is defined once for every chart".
- **Accent:** violet behind the row "a modeling layer?". No blue.
- **Bubbles:**
  - linh: "the demo looked so good."
  - an: "demos always do. ask these five instead."

#### `4-10-a-fair-trial.js`

- **Reader gets:** set the weights before the demos, and drop a tool that fails a must-have even if its total is high.
- **Caption:** "four tools, the same task, and weights written down before the first demo."
- **People:** linh (left, neutral), an (middle, happy), hoa (right, happy).
- **Draw:** the table of block W: question, weight, then Harbor, Pebble, Lotus, Bamboo, and the total row. The Pebble column is crossed out with one long line. Grey notes: "total = score × weight, added up"; "a must-have is not a big weight. a 0 there means out."; "made-up names".
- **Accent:** violet behind Pebble's 0. A blue circle around Harbor's 22.
- **Bubbles:**
  - linh: "pebble came second. why is it out?"
  - an: "no modeling layer. we'd be back to two revenues."

#### `4-11-what-an-learned.js`

- **Reader gets:** the five ideas of chapter 4 in one place.
- **Caption:** same layout as 1-11, with "chapter 4".
- **People:** an (left, happy).
- **Draw:** five lines: "wrong numbers are silent, so test them"; "a good test fails when the code is broken"; "compare saved numbers with the source"; "show the data's date, its meaning and its owner"; "judge a tool by your team, not by its demo".
- **Accent:** violet behind "test them". No blue.
- **Bubbles:**
  - an (`think:true`): "i think i can take a day off."

### Epilogue

#### `5-01-the-page-speaks.js`

- **Reader gets:** a dashboard is trusted when it can tell its readers about a problem without its builder.
- **Caption:** "epilogue: 3 april. an is on a beach in da nang. a load has stopped."
- **People:** linh (left, `point` at the page), tuan (right, neutral), an small in a round inset at the top right, happy, with a wave line and a sun.
- **Draw:** a big browser page "Homestay revenue": the caption "Data through 2026-03-31", a warning box "The data is 3 days old.", then Paid revenue `$1,200,000`, Paid bookings `2,779`, Average booking value `$432`, each with a small `?`.
- **Accent:** violet behind "The data is 3 days old." No blue.
- **Bubbles:**
  - linh: "it says the data is old. i'll decide tomorrow."
  - tuan: "the load stopped. i'm on it."
  - an (`think:true`): "nobody called me. perfect."

#### `5-02-the-end.js`

- **Reader gets:** the story is over, and the free course is where you build this dashboard yourself.
- **Caption:** "the end" by hand at about 130px, then "reading about it is not enough. build it." at 56px.
- **People:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, all happy, an `wave`. Names under the feet.
- **Draw:** a terminal window with two lines: `$ cd learn_dashboards`, `$ uv run dashboards-learn`. Under it, 50px: "the course: dashboards and metrics", then "marklearndata.com/courses/#dashboards" on its own line, then in grey "10 stages, free, on your own computer. the page shows how to install it."
- **Accent:** violet behind the address. No blue.
- **Bubbles:** none.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble or a window, bubbles overlapping faces or each
other, a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent data.
Compare every number and every line of code with this brief, character by character. Check that bar
lengths and chart points match their numbers. Count the violet swipes (one at most) and blue marks
(one at most). Re-render until clean (usually two passes).

## Build the PDF

```sh
~/.nvm/versions/node/v22.23.2/bin/node tools/pdf.mjs comics/dashboards/images pdfs/dashboards-comic.pdf
```

It binds every PNG in `comics/dashboards/images/` in file-name order. Whoever assembles the comic runs
it once, after all 48 pages are checked. Page artists do not run it.
