# App database vs warehouse

Card text: The same booking lives in the app database and in the warehouse. Follow two questions down to the disk, count what each one reads, and see why.

Course: `sql`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## The answer

The app database does many small reads and writes of whole rows (OLTP). The warehouse does a few big reads of
some columns (OLAP). Row store and column store are why.

## Story

an (analyst) finds booking 44 in two databases and thinks that one of them is a waste. tuan (engineer) shows the
two questions that people ask: a guest wants one booking, linh (founder) wants one column of all of them. The comic
follows both questions down to the disk. The app database is quick with the first and reads far too much for the
second. The warehouse keeps the same table the other way, so the second question gets cheap. Then the price of
that: a new booking has to go to twelve places. Page 1-10 decides.

One picture comes back on many pages: a cylinder. The app database holds long bars that lie down, one bar per
booking. The warehouse holds strips that stand up, one strip per column. Violet marks what the page is about.

| Page | Main shape | People | The question it leaves open |
| --- | --- | --- | --- |
| 0-01 | two cylinders, one swipe through both | nobody | why two homes? |
| 1-01 | two closed cylinders with the same card | an between them, tuan | who needs the second one? |
| 1-02 | a phone screen next to a long strip of paper | jia, linh | what does each question cost? |
| 1-03 | one big page on a pile of pages | nobody | how do you find one booking in all those pages? |
| 1-04 | a wall of small pages, one of them marked | tuan | and linh's question? |
| 1-05 | the same wall, every page read, one blown up | linh | can the table be kept in another way? |
| 1-06 | a cylinder with strips, one pulled out, two bars to scale | an | the bar is so short. is that only the one strip? |
| 1-07 | a city strip, a list of six names, a strip of numbers | nobody | so why does the app not work like this too? |
| 1-08 | one booking, one arrow left, twelve arrows right | tuan | so who gets which one? |
| 1-09 | two crowds, one above the other | guests, and all five colleagues | how do i decide? |
| 1-10 | three cards with "take this when" | an | |
| 1-11 | a short list | an | |

The pages in "the analytics stack" that explain the same words (1-05, 1-06, 2-04, 2-05, 2-06) show a table with one
row boxed and one column boxed, and row boxes next to column boxes. Those drawings do not come back here.

## Data

From `bookings.csv`, checked with DuckDB on 2026-12-24. The table has 12 columns.

| id | user_id | platform | state | amount_vnd | city of the home |
| --- | --- | --- | --- | --- | --- |
| 42 | 21 | web | checked_out | 3,000,000 | Hanoi |
| 43 | 12 | web | checked_out | 3,000,000 | Hanoi |
| 44 | 5 | web | checked_out | 1,500,000 | Hanoi |
| 45 | 9 | ios | cancelled | 1,800,000 | Hanoi |
| 46 | 28 | web | checked_out | 6,600,000 | Ho Chi Minh City |
| 47 | 27 | android | checked_out | 2,400,000 | Hoi An |
| 48 | 34 | android | checked_out | 2,800,000 | Hanoi |
| 49 | 34 | ios | checked_out | 3,600,000 | Hanoi |
| 50 | 24 | ios | checked_out | 8,400,000 | Hanoi |

- Booking 44, all 12 columns: id 44, user_id 5, listing_id 2, created_at 2020-01-04 10:30, check_in 2020-01-14,
  nights 1, adults 2, children 0, babies 0, platform web, state checked_out, amount_vnd 1,500,000. User 5 is Jia Koh.
- All 400 bookings together: 1,306,100,000. Cancelled bookings are in it, so no page calls it revenue.
- Booking 400, the last one in the file: user 55, listing 8, 2020-06-29 12:00, android, confirmed, 2,700,000.
- The six cities of `cities.csv`: 1 Hanoi, 2 Da Nang, 3 Hoi An, 4 Ho Chi Minh City, 5 Da Lat, 6 Singapore. `bookings`
  has no city. So page 1-07 asks "what if every booking also had its city name?", and 1-08 keeps to 12 columns.

From "Measured numbers" in `comics/BRIEF.md` (M). The pages compare pages and MB, never times:

- Postgres, one booking by its id: 4 pages, the index included. The sum of the money: all 147,800 pages, 1.2 GB.
- The sum reads 1,211 MB in Postgres and 42 MB in DuckDB, 29 times less. The one strip is about a third of the
  136 MB, so the page does not say that the strip alone explains the 29. The next page gives the second reason.
- 10,000,000 bookings / 147,800 pages = about 68 bookings a page.
- Ten million city names: 82 MB as plain text, 4.7 MB in DuckDB.

## Sources

Opened on 2026-12-24.

- S1, Postgres: https://www.postgresql.org/docs/18/storage-page-layout.html . Every table and index is an array of
  pages of a fixed size, usually 8 kB.
- S2, Postgres: https://www.postgresql.org/docs/18/indexes-intro.html . Without an index the system reads the whole
  table. With one it may walk only a few levels into a search tree, like the index at the end of a book.
- S3, Amazon Redshift: https://docs.aws.amazon.com/redshift/latest/dg/c_columnar_storage_disk_mem_mgmnt.html . Most
  OLTP transactions read and write whole records, one or a few at a time, so row-wise storage suits them. In
  columnar storage a block holds the values of one column. A row-wise database also reads the columns that a
  query does not need. Values of one type compress well together.
- S4, AWS: https://aws.amazon.com/compare/the-difference-between-olap-and-oltp/ . OLTP is online transaction
  processing, OLAP is online analytical processing. Two kinds of work.
- S5, DuckDB: https://duckdb.org/2022/10/28/lightweight-compression.html . Dictionary encoding keeps each different
  value once and stores a small number in its place.
- S6, Microsoft: https://learn.microsoft.com/en-us/sql/relational-databases/indexes/columnstore-indexes-overview .
  Writing small batches to a columnstore is expensive, so SQL Server first parks them in a rowstore. A
  columnstore index can also stand on an OLTP table.
- S7, DuckDB: https://duckdb.org/docs/2.0/data/insert.html . Avoid many inserts of one row, put many rows in one statement.
- S8, Postgres: https://www.postgresql.org/docs/18/hot-standby.html . A standby takes read-only queries. Its data
  arrives with a delay.
- S9, Amazon RDS: https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_ReadRepl.html . Reports can run on a
  read replica and not on the production database.

## Pages

### `0-01-cover`

- Reader gets: the app database keeps booking 44 as one whole row. The warehouse keeps the same booking as one cell in each column strip.
- One line of text: "one booking, two homes."
- Drawing: two cylinders at the same height. Left: seven bars, bookings 42 to 48. Right: three strips with the same
  values. One violet swipe goes through both at booking 44: one whole bar, three separate cells.
- Source: S3.

### `1-01-why-twice`

- Reader gets: a booking often lives in two places: in the database behind the app, and as a copy in the warehouse, a database for questions.
- Caption: "an finds booking 44 in the app database. and again in the warehouse."
- People: an, analyst; tuan, engineer.
- Drawing: two closed cylinders, each with the same small card (44, checked_out, 1,500,000). A blue arrow "a copy".
  Under them: "the app runs on this one", "a database for questions".
- Bubbles: an "the same booking, twice? what a waste." tuan "wait. look at who asks, and what they ask."

### `1-02-two-questions`

- Reader gets: the app wants one booking with all its columns. A report wants one column of all the bookings.
- Caption: "a guest and the founder ask about the same table."
- People: jia, guest; linh, founder.
- Drawing: left, a phone screen "my booking" with the 12 fields of booking 44. Right, a long strip of paper with the
  amounts of bookings 42 to 48, dots, and the sum 1,306,100,000. Under them "1 booking, 12 columns" and
  "400 bookings, 1 column".
- Bubbles: jia "is my booking ok?" linh "how much are all our bookings worth?"
- Source: the queries above.

### `1-03-rows-in-pages`

- Reader gets: a row store keeps all the columns of one booking side by side, and packs whole bookings into pages, usually 8 KB each.
- Caption: "the app database keeps each booking whole, and packs bookings into pages."
- People: nobody.
- Drawing: a pile of pages. The front one shows bookings 42 to 48 as whole bars, 44 in violet. "one page, 8 KB",
  "about 68 bookings".
- Under it: "a row store: one booking, one place."
- Source: S1, S3, M.

### `1-04-find-one`

- Reader gets: to show one booking, the app database follows its index and reads only 4 pages, index included. The whole table has 147,800.
- Caption: "jia opens booking 44. the index knows the right page."
- People: tuan.
- Drawing: the query, a small index with an arrow from id 44, a wall of small pages with one in violet. "4 pages read. index
  included. a table of 10 million bookings has 147,800."
- Bubble: tuan "like the index at the back of a book. you do not read the whole book."
- Source: S2, M.

### `1-05-add-one-column`

- Reader gets: to add up one column, a row store reads every page of the table, with all the other columns too.
- Caption: "linh's question needs only the money. but the money sits inside the rows."
- People: linh, beside the wall, silent.
- Drawing: the sum as a query, the same wall all in violet, and one page blown up with the other columns in grey and
  the amounts in ink. "all 147,800 pages read. 1.2 GB. linh asked for one column, not for all of them." The page does not say twelve: the measured
  table has `city_name` too.
- Source: S3, M.

### `1-06-one-strip-each`

- Reader gets: a column store keeps each column in its own strip, so the same sum reads one strip: 42 MB, where the row store reads 1,211 MB.
- Caption: "the warehouse cuts the table the other way: one strip per column."
- People: an.
- Drawing: a cylinder with three strips and an empty place, "12 columns, 12 strips. here are 4." The amount strip is pulled out to an. Below, two bars to scale:
  1,211 MB and 42 MB. "one reason is the strip. the next page has another."
- Bubble: an "one strip. the rest stays shut."
- Source: S3, M.

### `1-07-small-when-alike`

- Reader gets: values in one column look alike, so they compress well. A dictionary keeps each city name once and a short code per row: 82 MB becomes 4.7 MB.
- Caption: "a strip also packs small, because its values look alike."
- People: nobody.
- Drawing: the city strip of bookings 43 to 50, the six names with a number, the strip of numbers. Below, two squares with
  areas to scale: 82 MB and 4.7 MB. Under the caption: "what if every booking also had its city name?".
- Source: S3, S5, M. The numbers 1 to 6 are the ids of `cities.csv`. A real engine picks its own.

### `1-08-one-booking-in`

- Reader gets: a new booking goes to one place in a row store and to twelve strips in a column store, so most warehouses like big batches.
- Caption: "so why not keep the app like this too? watch one new booking come in."
- People: tuan.
- Drawing: booking 400 on top. One arrow to one bar in the row cylinder, twelve arrows to twelve strips.
- Bubble: tuan "too much work for one booking. i bring the warehouse many at once."
- Source: S3, S6, S7. The plan said "one write and twelve writes". A row store also updates its index, and column stores
  park small writes first, so the page counts places and not writes.

### `1-09-two-crowds`

- Reader gets: OLTP is many people with tiny questions, OLAP is a few people with heavy ones. The words name the work. Most OLTP databases store rows, most OLAP databases store columns.
- Caption: "two crowds, two kinds of work."
- People: a crowd of guests; an, tuan, linh, hoa, bao.
- Drawing: above, many small guests and a row cylinder, "OLTP: many tiny questions". Below, the five colleagues with their jobs and a strip
  cylinder, "OLAP: a few heavy questions". The full names stand beside both words. Under the cylinders: "mostly row stores",
  "mostly column stores". "a drawing, not real counts".
- Bubbles: a guest "show my booking." hoa "bookings per city, per month?"
- Source: S3, S4. The exception behind "most": S6.

### `1-10-which-one-when`

- Reader gets: the screens of the app use the app database. Questions over many rows use the warehouse. A small company can start with a read replica.
- Caption: "start with the first one. add the next when your questions grow."
- People: an.
- Drawing: three cards, each with a small cylinder and "take this when".
  - app database: "a screen of the app shows or changes one booking."
  - read replica: "you are small, and a few reports slow the app down." Beside the name: "a read-only copy".
  - warehouse: "many questions read many rows, but only a few columns."
- Bubble: an "a replica protects the app. but a big sum still reads every page."
- Source: S3, S8, S9.

### `1-11-what-an-learned`

- Reader gets: the app reads and writes whole rows, reports read a few columns of many rows. Row stores and column stores are each built for one of the two.
- Lines: "the app wants one whole booking. a report wants one column of them all." / "whole rows are quick to find
  and quick to write." / "strips are quick to add up, and they pack small."
- In one breath: "app databases do many small reads and writes of whole rows (OLTP), so most store rows, and warehouses
  do a few big reads of some columns (OLAP), so most store columns."
- Source: the pages before.
