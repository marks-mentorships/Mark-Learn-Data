# BI extract vs live query

Card text: An extract is a fast copy, as old as its last refresh. A live query is fresh, but every click asks the warehouse again.

Course: `dashboards`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

On 9 April 2020 at 9:00, linh (founder) sees 241 bookings and tuan (engineer) sees 243. an (analyst) follows
each number down to the place it comes from. linh's charts read a copy from 6:00. tuan's charts ask the
warehouse. The comic then shows the price of each way, two ways to mix them, and a rule to choose.

One picture comes back on many pages: a number, a clock, and a wire that goes down from the chart. With an
extract the wire stops at a box with a clock on it, the copy. With a live query it goes on to the warehouse
at the bottom. The clock shows how old the number is.

| Page | Main shape | The question it leaves open |
| --- | --- | --- |
| 0-01 | two screens, two wires, one warehouse | how old is your number? |
| 1-01 | one big clock, two big numbers, three people | where does each number come from? |
| 1-02 | BI tool above, warehouse below | why would anybody want an old copy? |
| 1-03 | the copy cut into columns, linh clicks | what is the price? |
| 1-04 | a time line and two rows of ticks | and tuan's chart? |
| 1-05 | three charts, three pieces of SQL, one warehouse | is live always better? |
| 1-06 | a grid of 50 queries | what happens when they all come at once? |
| 1-07 | a queue in front of the warehouse | can live be cheap? |
| 1-08 | a big table and a table with 6 rows | can i have both? |
| 1-09 | one number made of two parts | how do i decide? |
| 1-10 | three cards with "take this when" | |
| 1-11 | a short list | |

## Words

- **extract**: always the thing, "a copy in the BI tool". Never the verb.
- **refresh**: make the copy again. Never the button that opens a page again: people "open" or "click".
- **BI tool**: the program that draws the charts. **warehouse**: a database for questions.
- The names of the two ways: extract and live connection in Tableau, Import and DirectQuery in Power BI. "Live
  connection" means something else in Power BI, so always say which tool.
- Power BI, Tableau and their names above are the only tools in this comic.

## Data

From `bookings.csv`, `listings.csv` and `cities.csv`, checked with DuckDB on 2026-12-24. The pages count bookings
made, in every state. `city_name` belongs to the home that was booked. The file
has no such column: in this comic the `bookings` table of the warehouse already has it, joined from the other two files.

| id | created_at | city_name |
| --- | --- | --- |
| 240 | 2020-04-07 18:20 | Da Lat |
| 241 | 2020-04-07 18:36 | Ho Chi Minh City |
| 242 | 2020-04-09 07:11 | Da Lat |
| 243 | 2020-04-09 07:30 | Hanoi |

| Bookings | made before 6:00 | made before 9:00 |
| --- | --- | --- |
| all | 241 | 243 |
| Hanoi | 67 | 68 |
| Da Lat | 47 | 48 |
| Hoi An | 44 | 44 |
| Ho Chi Minh City | 42 | 42 |
| Singapore | 21 | 21 |
| Da Nang | 20 | 20 |
| November, December, January, February, March | 12, 30, 44, 57, 79 | the same |
| April | 19 | 21 |

- All 241 are older than 9 April. The other two are from that day, so 241 old + 2 of today = 243 (page 1-09).
- The files do not say when a row reached the warehouse. The comic lets each booking arrive at once, at its
  `created_at`.
- 9 April 2020 was a Thursday. The Monday on page 1-07 is made up and prints neither date nor 241 or 243.
- There are no measured times for this comic. No page prints seconds or "times faster".

## Sources

Opened on 2026-12-24.

- S1, Tableau: https://help.tableau.com/current/pro/desktop/en-us/extracting_data.htm . An extract is saved separately
  from the original data, to enhance performance.
- S2, Tableau: https://help.tableau.com/current/pro/desktop/en-us/perf_extracts.htm . Live is a direct connection. An
  extract is "a compressed snapshot", loaded into memory as needed.
- S3, Microsoft: https://learn.microsoft.com/en-us/power-bi/connect-data/desktop-directquery-about . Import has an
  "in-memory columnar engine", is the default to start with, and does not show changes until a refresh. With
  DirectQuery each visual sends one or more queries. DirectQuery is for data that changes too often or is too large
  to import. A hybrid table takes recent rows from the source and history from the copy.
- S4, Microsoft: https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data . 8 scheduled refreshes a day on
  shared capacity (Pro), 48 on Premium. A refresh by hand does not count. Microsoft counts Premium per user and Fabric
  capacity with Premium, so pages 1-04 and 1-09 print only "Premium".
- S5, Microsoft: https://learn.microsoft.com/en-us/power-bi/guidance/directquery-model-guidance . When a page opens or a
  filter changes, all its visuals ask again. Only some queries run at the same time, the rest wait in a queue.
- S6, Microsoft: https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-understand-storage . Power BI keeps
  imported data in columns, and each different value once (dictionary encoding).
- S7, Microsoft: https://learn.microsoft.com/en-us/power-bi/connect-data/service-dataset-modes-understand . The limits of
  S4 again. Hybrid tables need Premium.
- S8, Snowflake: https://docs.snowflake.com/en/user-guide/warehouses-overview . A running warehouse is billed per second,
  stops by itself when nobody asks, and puts queries in a queue when it is full.
- S9, Snowflake: https://docs.snowflake.com/en/user-guide/querying-persisted-results . The same query on unchanged data can
  get the stored result. That is why page 1-06 says "about 50".

Tableau does not say on these pages that an extract is stored by column, so page 1-03 says it for Power BI.

## Pages

### `0-01-cover`

- Reader gets: the same chart shows two numbers, because one reads a copy from 6:00 and the other asks the warehouse now.
- One line of text: "how old is your number?"
- Drawing: two screens with the same chart, 241 and 243. Below the left one a box with a clock at 6:00, "extract",
  where the wire stops. From the right one a wire to the warehouse, with a clock at 9:00, "live".
- Source: S2, the queries above.

### `1-01-two-numbers-at-nine`

- Reader gets: at 9:00 linh's dashboard says 241 bookings and tuan's screen says 243. Nobody is wrong: the two numbers have different ages (data freshness).
- Caption: "it is 9:00. linh and tuan count the same bookings."
- People: linh, founder; an, analyst; tuan, engineer.
- Drawing: a big clock at 9:00, "9 april 2020". Two screens, 241 and 243. Grey: "dashboard = a page of charts".
- Bubbles: linh "is my dashboard wrong?" an "no. ask how old each number is." tuan "mine is from 9:00."
- Source: the queries above.

### `1-02-the-extract`

- Reader gets: an extract is a copy of the table inside the BI tool. It was made at 6:00, and every chart reads that copy.
- Caption: "linh's charts never ask the warehouse. they read a copy from 6:00."
- People: linh.
- Drawing: above, the BI tool with the number 241 and the extract with rows 240 and 241. Below, the warehouse at 9:00
  with rows 240 to 243 and the words "a database for questions". An arrow with a clock at 6:00 goes up. Grey: "the program that
  draws the charts", "Tableau: extract. Power BI: Import."
- Bubble: linh "so my copy never saw 242 and 243."
- Source: S1, S2, S3 for the names.

### `1-03-why-it-is-fast`

- Reader gets: an extract is fast because it is near the chart, in memory, and stored by column (columnar). A click does not reach the warehouse.
- Caption: "linh clicks on Hanoi. the click stops at the copy."
- People: linh, inside the drawing, no bubble.
- Drawing: the chart by city, a short wire to the extract, which stands open as four columns. Only `city_name` is read,
  with each name kept once. Far below, the warehouse, behind a cross. "the extract is near the chart. only one
  column is read." Grey: "Power BI stores it by column, and each name only once."
- Source: S3, S6.

### `1-04-why-it-is-old`

- Reader gets: the number is as old as the last refresh, and BI tools limit scheduled refreshes: 8 a day in Power BI Pro, 48 in Premium.
- Caption: "after 6:00 the copy stands still. the bookings do not."
- People: linh.
- Drawing: a time line from 6:00 to 9:00. The warehouse goes 241, 242 (7:11), 243 (7:30). The extract stays at 241, "three hours
  old". Below, "refresh = make the copy again. scheduled ones are limited:", a day with 8 ticks and a day with 48 ticks.
- Bubble: linh "then my number can be three hours old at 9:00, and nothing is broken."
- Grey: "spread evenly: every 3 hours" and "spread evenly: every 30 minutes".
- Source: S4, the queries above.

### `1-05-live`

- Reader gets: in live mode every chart sends its own SQL at every click, so the number is as new as the warehouse. Tableau calls it a live connection, Power BI calls it DirectQuery.
- Caption: "tuan's charts keep no copy. each one sends its own SQL."
- People: tuan.
- Drawing: three charts, 243 for all, 68 for Hanoi, 21 for April, each with its SQL and a wire to the warehouse and back.
- Bubble: tuan "my number is as new as the warehouse. it cannot be newer."
- Grey: "a query: a question, written in SQL" and the two tool names.
- Source: S2, S3.

### `1-06-count-the-queries`

- Reader gets: ten people who each open a page with five charts send about 50 queries. Each click on a filter sends about five more.
- Caption: "ten people open the live page. it has five charts."
- People: ten small people without names, no bubble.
- Drawing: a grid of ten people and five charts, a SQL slip in every cell, and one wire into the warehouse. Beside it,
  "one click on Hanoi: five charts ask again." and "with an extract: no query per click, only the copy at 6:00."
- Grey: "a chart can send more than one query. a repeated query may get a stored answer."
- Source: S3, S5, S9.

### `1-07-monday-at-nine`

- Reader gets: when everybody opens the live page at the same time, queries wait in a queue (concurrency), and the warehouse runs, and usually costs money, all morning.
- Caption: "what if all 50 come at once, on a monday at 9:00?"
- People: bao, sales.
- Drawing: 40 slips in a queue in front of the warehouse, 10 inside it. Below, the morning from 6:00 to 12:00: with an extract the
  warehouse runs once at 6:00, with live it runs from 9:00 on. "people click all morning. while it runs, you usually pay."
- Bubble: bao "i clicked once. why is my page still empty?"
- Grey: "a made-up monday. say 10 run at a time."
- Source: S5, S8.

### `1-08-make-live-cheap`

- Reader gets: point the live page at a small summary table (an aggregate) and it is quick again, but only as fresh as that table.
- Caption: "tuan's live page now reads a small table, made at 6:00."
- People: tuan, an.
- Drawing: the live screen with 241. The wire goes to `bookings_by_city` (`city_name`, `total`), 6 rows, in the warehouse. Beside it `bookings` with
  "243 rows at 9:00". An arrow with a clock at 6:00 goes from the big table to the small one.
- Bubbles: tuan "6 rows are easy to read. but it says 241 again!" an "make it again every hour. then it is about one hour old at most."
- Source: S3, the queries above.

### `1-09-some-of-each`

- Reader gets: some tools read old days from the extract and today live, in one chart. Power BI calls this a hybrid table.
- Caption: "some tools do both in one chart: old days from the copy, today live."
- People: linh, tuan.
- Drawing: one screen with 241 + 2 = 243. A wire from 241 to the extract, 6:00. A wire from 2 to the warehouse, 9:00.
- Bubbles: linh "now we see the same number." tuan "but if an old booking changes, the copy waits for its refresh."
- Grey: "Power BI: a hybrid table, only in Premium"
- Source: S3, S7, the queries above.

### `1-10-which-one-when`

- Reader gets: a daily decision: extract. A screen people act on within minutes: live. Too big to copy, and totals are enough: live on a summary table.
- Caption: "how old may the number be? start with that question."
- People: an.
- Drawing: three cards, each with a small screen, a wire and a warehouse. A clock at 6:00 in the copy, a clock at 9:00 on
  the live wire, a small table with a clock at 6:00 in the third warehouse.
  - extract, "start here": "a number from this morning is good enough for the decision."
  - live: "somebody acts on the number within minutes."
  - live on a summary table: "the table is too big to copy, and totals are enough."
- Bubble: an "and ask when the warehouse gets new rows. live cannot be newer."
- Source: S3.

### `1-11-what-an-learned`

- Reader gets: an extract is fast and as old as its last refresh. Live is fresh, and every click is a query somebody usually pays for. Ask how old the number may be.
- Lines: "an extract is a copy: fast, and as old as its last refresh." / "live is as new as the warehouse, and every click
  gives it work." / "ask first: how old may this number be?"
- In one breath: "an extract is a fast copy that gets old, and a live query asks the warehouse at every click, so it is
  fresh, but usually slower and rarely free."
- Source: the pages before.
