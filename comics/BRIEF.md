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
- One picture carries the comic and comes back on most pages, changed a little each time. In ETL vs ELT it is a
  door into the warehouse: the T stands in front of it or behind it. Helpers that several pages share may go in
  `comics/<slug>/kit.js`, loaded with a second `// kit:` line.
- Vary the pages. On at least 5 of the 12, do something else than two people with two bubbles along the bottom:
  one person beside the drawing, a person inside it, three people, or nobody.
- At most two grey notes on a page. A page that needs more has too many ideas.
- The same thing looks the same in every comic: a database is a `cyl()`, a screen or a query is a `frame()`, a
  file is a `rect()` with its name on it, a table has a header row and a line under it.
- The first page with people names their job: "an, analyst", "tuan, engineer", "linh, founder", "hoa,
  marketing", "bao, sales".
- The textbook name of an idea (OLTP, MPP, 2NF, WAL) stands in a "Reader gets" line, because those lines
  feed the site search. Explain the name on the same page.
- `1-10` helps the reader decide: one wide box per option, each with a small version of the main picture, its
  name and "take this when ...". Each reason is true for that option only.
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
- a term without an explanation on the page where it first shows
- one word with two meanings (load, join), or one thing with two names (home and listing)
- a number without its unit, or "all" and "never" where the source has exceptions
- a caption that does not break at the end of its sentence
- table names or headers that touch a line, and a cylinder whose lid does not meet its walls
- a `BRIEF.md` that no longer matches the pages, or a card text of more than two sentences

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

Measured on 2026-12-24 on a laptop (Apple M4 Pro, 12 cores, 24 GB) with DuckDB 2.0.1 and with Postgres 18.7 in a
container, both on default settings. Warm cache, the middle one of three runs. 1 MB is 1,000,000 bytes, a Postgres
page is 8 KB. Three rules for the pages:

- Compare pages and MB between Postgres and DuckDB, never their times: they ran under different conditions.
- Booking 44 in `big_bookings` is not booking 44 of the comics. Take counts, sizes and times from here, never a row.
- Use the rounded numbers below as they are.

**app-db-vs-warehouse**

- Postgres, `WHERE id = 44`: 4 pages, 0.10 ms. Postgres, `sum(amount_vnd)`: all 147,800 pages, 1.2 GB, 0.33 s.
- DuckDB, the same sum: it reads 42 MB of 136 MB. Postgres reads 1,211 MB for the same answer, 29 times more.
  Prices are one of the widest columns, so this one strip is about a third of the table: write "one strip", not
  "a tiny part".
- The whole table: 1,211 MB in Postgres, 136 MB in DuckDB. Ten million city names: 82 MB as plain text, 4.7 MB in
  DuckDB.

**index-vs-partition** (Postgres)

- One guest's 10 bookings: without an index 147,800 pages, 0.14 s. With an index on `user_id` 13 pages, 0.13 ms,
  about 1,100 times faster. 0.14 s does not feel slow to one person: print the pages, or say that every guest who
  opens the screen costs a read of the whole table.
- An index on `state`, and a sum of the money. For `checked_out` (78% of the rows) Postgres reads the whole table:
  147,800 pages, 0.46 s. Forced to use the index: 154,469 pages, 0.64 s. For `checked_in` (1.5%) it uses the index,
  and still opens 95,670 pages, 65% of the table, because those rows are spread over all of it.
- The question has to need another column, such as the money. For `count(*)` alone Postgres does use the index.
- Adding 1 million rows: 1.9 s with only the primary key, 12 s with four more indexes. The four take 459 MB next to
  a table of 1,211 MB. Say "on our laptop": the factor depends on the memory of the server.

**single-node-vs-distributed** (DuckDB)

- Which guests booked the same home more than once? The engine has to remember almost 10 million groups. No limit:
  620 MB of memory, 0.10 s. Limit of 200 MB: 450 MB parked on disk, 0.40 s, the same answer. Limit of 50 MB: it
  stops with `Out of Memory Error`.
- One heavy question: 1.2 s with 1 thread, 0.26 s with 8 threads. About 5 times faster, not 8.

**csv-vs-parquet** (DuckDB)

- The same bookings: 932 MB as CSV, 233 MB as Parquet. The sum reads the whole CSV (0.40 s) or 8.8 MB of the
  Parquet file (6.6 ms), about 60 times faster.
- The Parquet file has 82 row groups of 122,880 rows. Only 5 of the 82 can hold January 2020. This works because the
  file is in the order of `created_at`. Print the row groups, not the time.
- `city_name`: 82 MB as plain text, 3.8 MB in Parquet: the six names once per row group, and 3 bits per row. `id`,
  `user_id`, `listing_id` and `created_at` have too many different values for a dictionary. They take 197 of the
  233 MB.

**full-incremental-cdc** (Postgres, a made-up day, 2020-01-08)

- Four events, in this order: insert 45 (user 9, listing 8, pending, 1,800,000, at 17:47), update 44 from confirmed to
  checked_in (18:00), update 44 to checked_out (21:00), delete 43.
- By default an update event brings only the new row, and the delete event is just `id 43`. After `ALTER TABLE
  bookings REPLICA IDENTITY FULL` both bring the whole old row too.
- `WHERE updated_at > '2020-01-08 00:00'` gets 2 rows after that day: 44 checked_out (21:00) and 45 pending (17:47).
- A slot nobody reads keeps 210 MB of log after 1 million new rows. By default nothing limits it
  (`max_slot_wal_keep_size` is -1).

**star-vs-snowflake** (DuckDB, 1 million homes)

- 5.8 MB as a star, with city, region and country as text on every home. 5.5 MB split into three tables. The three
  text columns are 22 MB as plain text and 1.6 MB stored. Say that the split saves "less than a tenth".

Measured on 2026-12-25 on the same laptop. Print "on our laptop" or "about" next to a time.

**hash-mask-encrypt** (Python, one core, the made-up number `0123456789`)

- Its SHA-256 starts with `84d89877`. The laptop finds it again in 1.5 s by hashing the numbers that start with 012,
  one after the other. All 10 million of them take 4.3 s. Keep "that start with 012" in the sentence.
- Hashed with a secret (HMAC), there are 0 matches in the same 10 million tries. Whoever has the secret finds the
  number in 4.3 s, so the secret has to stay secret.
- The same secret gives the same text every time, so a join works. Two secrets give two texts, and the join breaks.
  For a text on a page, take a made-up secret and write it down in the comic's `BRIEF.md`, so that it can be checked.

**vm-container-serverless** (Docker on a Mac, the image was already there)

- A container starts, prints one line and is gone in about 0.4 s. The same line without a container: 0.016 s. The image
  is 43 MB to download and 200 MB on the disk.
- This is the container alone. On a Mac, containers run inside a small Linux machine, and that one was already on.
  Nobody measured a VM or a serverless function: print no time for them.

**sql-vs-nosql** (MongoDB 8 and Postgres 18, the 400 bookings, counts only)

- The screen of booking 44 with guest, home, city, payment and review: 1 document, or 6 tables and 5 joins.
- Home 2 gets a new name: 28 documents change, or 1 row.
- A typing mistake in a field name, `has_pol` for `has_pool`: MongoDB takes it, unless the collection has a rule
  (`$jsonSchema`). Then it says `Document failed validation`. Postgres says
  `column "has_pol" of relation "listings" does not exist`.
- "What did guests from Singapore pay, per room type?" The tables answer with 4 joins: entire home 115,250,000,
  private room 49,700,000, shared room 17,550,000 VND, refunds taken off. The documents give an empty answer and no
  error, because the guest's country is not in them. With the country added to 376 documents, the sums are the same.
  Write "these documents do not hold the answer", not "MongoDB cannot": it has a join too (`$lookup`).
- 15 of the 400 bookings name a guest (81, 82, 83) who is not in `users.csv`, and 9 have no guest. A foreign key in
  Postgres refuses the 15. MongoDB takes them.

**star-vs-one-big-table** (DuckDB, 10 million bookings, every home and every guest has a name of its own)

- 146 MB as a star, 398 MB as one big table, 2.7 times more. As Parquet: 247 and 503 MB.
- Words that repeat pack very well: seven columns such as city, country, room type and month are 546 MB as plain text
  and 28 MB in the file. Names do not: home title, guest name and email are 567 MB as plain text and 241 MB in the
  file. Without those three, the big table is only 8% bigger than the star.
- Revenue per city and month: 34 ms with the star, 25 ms with the big table. Revenue per guest country: 34 and 12 ms.
  The answers are the same. The big table is a little faster because it needs no join. Nobody would notice, so say so.
- One home gets a new name: 1 row in the star, about 100 rows in the big table. In the 400 bookings: 36 for home 8.

The table, so that anyone can build it again (DuckDB, run in a copy of `learn_data_modeling`):

```sql
CREATE OR REPLACE TABLE big_bookings AS
WITH ids AS (
    SELECT
        range AS id,
        TIMESTAMP '2019-01-01' + to_seconds((range - 1) * 63158400 // 10000000) AS created_at,
        hash(range, 'guest') % 1000000 + 1 AS user_id,
        hash(range, 'home') % 100000 + 1 AS listing_id,
        hash(range, 'row') % 400 + 1 AS sample_id   -- one of the 400 rows of bookings.csv
    FROM range(1, 10000001)
)
SELECT ids.id::BIGINT AS id, ids.user_id::BIGINT AS user_id, ids.listing_id::BIGINT AS listing_id, ids.created_at,
    ids.created_at::DATE + (s.check_in - s.created_at::DATE)::INTEGER AS check_in,
    s.nights::INTEGER AS nights, s.adults::INTEGER AS adults, s.children::INTEGER AS children,
    s.babies::INTEGER AS babies, s.platform, s.state, s.amount_vnd::BIGINT AS amount_vnd, c.city_name
FROM ids
JOIN 'data/bookings.csv' AS s ON s.id = ids.sample_id
JOIN 'data/cities.csv' AS c ON c.id = hash(ids.listing_id, 'city') % 6 + 1
ORDER BY ids.id;
```
