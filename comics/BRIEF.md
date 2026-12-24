# Short comics: shared brief

A short comic explains one choice between two or three ideas, such as ETL and ELT. It answers "which
one, and when?" in 12 pages and stands alone: a reader can open any of them first.

The 48-page comics tell the story of a course. This file holds what is different for the short ones.
Everything else is the same: the helpers and page rules 1 to 9 in `comics/analytics-stack/BRIEF.md`, and
table rules 11 to 19 in `comics/data-modeling/BRIEF.md`.

## Files

- `comics/<slug>/src/<page>.js`, `images/<page>.png` and `.webp`, `BRIEF.md`, `index.html`.
- 12 pages: `0-01-cover`, `1-01-...` to `1-10-...`, and `1-11-what-an-learned`. No cast page, no chapters.
- The comic's own `BRIEF.md` starts with a line `Card text: ...`, one or two sentences of at most 170
  characters. It becomes the page description and the text on the card in the library. Then it lists, per
  page: the "Reader gets" sentence, caption, people, drawing, exact data, bubble lines, and the source of
  every claim.
- `<body data-comic="<slug>" data-course="<course>">` in `index.html` names the course that the last link opens.
- Titles have no apostrophe: the site scripts read them from `comics/reader.js` with a simple pattern.

## Format

- The cover shows the title, one drawing that already holds the difference, and no more than one line of text.
- One idea a page. The drawing must make sense without the bubbles.
- The same thing looks the same in every comic: a database is a `cyl()`, a screen or a query is a `frame()`, a
  file is a `rect()` with its name on it, a table has a header row and a line under it.
- The first page with people names their job: "an, analyst", "tuan, engineer", "linh, founder", "hoa,
  marketing", "bao, sales".
- The textbook name of an idea (OLTP, MPP, 2NF, WAL) stands in a "Reader gets" line, because those lines
  feed the site search. Explain the name on the same page.
- `1-10` helps the reader decide: the options side by side, each with "take this when ...".
- `1-11` has three takeaways in an's words, then "in one breath:" and one sentence a reader can say in an
  interview.
- Be fair to both sides. Write "most" or "usually" where there are exceptions.
- A made-up event says so on the page: "what if ..." or "a made-up day". A diagram that shows counts nobody
  measured says "a drawing, not real counts" in grey.

## What editors keep finding

Look for these first:

- a pointing arm that crosses the head: put the target on the side the figure faces
- a bubble tail under 80px, a bubble closer than 40px to the page edge, or two bubbles that touch
- text that touches the edge of its box, or a violet swipe wider than its table
- a caption whose last line is one word
- table columns lined up with spaces: the font is not monospaced, so place each column by its x
- feet, labels or text in the signature corner
- a PNG older than its script: render all 12 pages again at the end

## Data

One world for all short comics: the CSV files in `data/` of the public repo `learn_data_modeling`: 400 bookings,
24 homes, money in VND. Never borrow rows from other comics. Booking 44 has other values in the ingestion and
dbt comics.

Checked on 2026-12-24 with DuckDB 2.0.1:

| Fact | Value |
| --- | --- |
| Booking 44 | user 5, listing 2, 2020-01-04 10:30, web, checked_out, 1,500,000 |
| Bookings by state | checked_out 310 (993,750,000), cancelled 50 (177,250,000), confirmed 27 (86,950,000), pending 7 (26,450,000), checked_in 6 (21,700,000) |
| Finished stays by country | Vietnam 968,100,000, Singapore 25,650,000 |
| Shared homes | 14 Sunrise Suite, Da Nang: Quang Bui 50, Nga Ho 30, Duc Mai 20. 4 Quiet Attic, Hanoi: Minh Vu 60, Mai Do 40. 9 Beach Cabin: Quang Bui 50, Hieu Ly 50. 24 Blue Door: Quang Bui 100. No host has only one home |
| Listing 8, Train Street Flat | 600,000 from 2019-10-26, 700,000 from 2020-02-01, 900,000 from 2020-05-20 |
| The same 24 homes, 2019-10-07 to 2020-06-30 | overwrite: 24 rows. One row per version: 40 rows. One copy per day: 6,148 rows (268 days). No home changes twice in one day |
| Bookings on 2020-04-09 | 241 at 6:00, 243 at 9:00 |

## Measured numbers

400 rows cannot show file sizes or scans. `big_bookings` is a made-up table with 10 million rows: the 12 columns
of `bookings.csv` plus `city_name`, 1 million guests, 100,000 homes. A page that shows one of these numbers
says "measured on one laptop, 10 million made-up bookings" in grey. If a number does not support its page,
change the page, not the number.

<!-- measured: start -->
<!-- measured: end -->
