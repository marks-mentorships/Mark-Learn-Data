# ETL vs ELT

Card text: ETL cleans the data before it enters the warehouse. ELT loads it raw and cleans it inside, so you can change a rule and run it again.

Course: `dbt`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

tuan (engineer) and an (analyst) must bring the bookings of the app into a new warehouse. Both plans
have the same three steps, and they fight about one of them. The comic shows both plans with the same
four bookings, then linh (founder) changes the rule for revenue. The ELT plan answers with one changed
line. Then two cases show why a small T before the load is sometimes needed. Page 1-10 decides.

One picture comes back on many pages: a door. The warehouse is behind it. A T in front of the door is
ETL, a T behind the door is ELT.

| Page | Main shape | The question it leaves open |
| --- | --- | --- |
| 0-01 | one cylinder with a door | where do you put the T? |
| 1-01 | three cards and two empty places | what does each plan look like? |
| 1-02 | one tall cylinder, top to bottom | and the other plan? |
| 1-03 | files, machines, door, left to right | both give the same number. so who cares? |
| 1-04 | one big table with two sums | who can give linh the new number? |
| 1-05 | the same query on two tables | is ELT always the answer? |
| 1-06 | a table cut in two | is privacy the only reason? |
| 1-07 | three odd files through one box | must i choose one of the two? |
| 1-08 | four letters, small and big | so Spark means ETL, and dbt means ELT? |
| 1-09 | one wall, the same tool on both sides | how do i decide? |
| 1-10 | three cards with "take this when" | |
| 1-11 | a short list | |

## Data

From `bookings.csv`, checked with DuckDB on 2026-12-24.

| id | state | amount_vnd |
| --- | --- | --- |
| 365 | checked_in | 2,800,000 |
| 366 | cancelled | 900,000 |
| 367 | checked_out | 2,800,000 |
| 368 | confirmed | 4,200,000 |

These four rows stand for all 400 bookings, 1,306,100,000 together.

| state | bookings | amount | old rule | new rule |
| --- | --- | --- | --- | --- |
| checked_out | 310 | 993,750,000 | yes | yes |
| confirmed | 27 | 86,950,000 | no | yes |
| checked_in | 6 | 21,700,000 | no | yes |
| cancelled | 50 | 177,250,000 | no | no |
| pending | 7 | 26,450,000 | no | no |

- Old rule: 310 bookings, 993,750,000. 90 bookings do not count.
- New rule: 343 bookings, 1,102,400,000. That is 33 bookings more.
- Booking 44: user 5, listing 2, 1,500,000 (page 1-07).
- Users 1, 2 and 5: Trang Phan, Long Nguyen, Jia Koh (page 1-06). `users.csv` has no passport numbers, so
  the page starts with "what if", and scribbles stand in the column instead of numbers.
- The photo, the old text format and the click log on 1-07 are made up. The page says so.

## Sources

Opened on 2026-12-24.

- S1, Microsoft: https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl .
  ETL changes the data in a separate engine, ELT in the target data store, and that is the only difference.
  Choose ETL to keep heavy work away from a weak target, for rules that need a special engine, or when
  data must be checked before the load. Choose ELT when the warehouse can grow and raw data must be kept.
  Spark can query the source data of an ELT pipeline.
- S2, AWS: https://aws.amazon.com/compare/the-difference-between-etl-and-elt/ . ETL uses a second server.
  With ELT the raw data can be transformed as many times as needed. ELT can hold images and documents too.
  Filtering and averaging fast sensor data before the load is a use of ETL. Both can be used together.
- S3, dbt: https://www.getdbt.com/blog/extract-transform-load . Drop, hash or mask personal data before it
  enters the warehouse. Some teams use both ways together.
- S4, dbt-spark: https://github.com/dbt-labs/dbt-adapters/tree/main/dbt-spark . "enables dbt to work with
  Apache Spark".
- S5, dbt: https://docs.getdbt.com/docs/introduction . dbt transforms raw data that is in the warehouse.
- S6, Spark: https://spark.apache.org/docs/latest/cluster-overview.html . The work runs on the machines of a
  cluster.
- S7, Spark: https://spark.apache.org/docs/latest/sql-data-sources-binaryFile.html . Spark reads whole
  binary files, such as images, into rows.
- S8, Integrate.io: https://www.integrate.io/blog/what-is-etlt/ . The name ETLT for a T on both sides.
- S9, Snowflake: https://docs.snowflake.com/en/user-guide/spark-connector . Spark can read from and write to a
  warehouse.

S2, S3, S8 and S9 are written by companies that sell such tools. The pages say "many" and "most", and take no
speed or cost claim from them.

## Pages

### `0-01-cover`

- Reader gets: ETL changes the data in front of the warehouse door. ELT loads it raw and changes it behind the door.
- One line of text: "same three letters. where do you put the T?"
- Drawing: one big cylinder with an open door. A T block in front of the door with ETL under it. A second T
  block behind the door with ELT under it. tuan stands outside, an inside.
- Source: S1.

### `1-01-same-letters`

- Reader gets: ETL and ELT are both extract, transform and load. The argument is where the T happens: before the load, or after it.
- Caption: "linh wants the bookings in a warehouse. tuan and an have two plans."
- People: tuan, engineer; an, analyst; linh, founder.
- Drawing: the card "E extract: take the rows out of the app", a door with the card "L load: put them in the
  warehouse", and the loose card "T transform: clean, change". Two empty dashed places, one on each
  side of the door, each with a question mark. The words "a database for questions" explain the warehouse.
- Bubbles: tuan "ETL: T before L." an "ELT: T after L." linh "same three steps. does it matter?"
- Source: S1.

### `1-02-load-then-dbt`

- Reader gets: in ELT the raw tables land in the warehouse as they came, and dbt cleans them there with SQL.
- Caption: "an's plan is ELT. load everything first, then clean it inside."
- People: an.
- Drawing: a tall cylinder. On top raw_bookings with the four rows and "400 rows". Below it a dbt window
  with the SQL, then finished_stays with row 367 and "310 rows".
- SQL: `SELECT id, state, amount_vnd` / `FROM raw_bookings` / `WHERE state = 'checked_out'`
- Bubble: an "the raw table stays. i only read from it."
- Source: S1, S5.

### `1-03-spark-then-dbt`

- Reader gets: in ETL the data is cleaned on other machines, here with Spark. Only the clean table is loaded, and dbt starts from there.
- Caption: "tuan's plan is ETL. clean the files first, then load the result."
- People: tuan.
- Drawing: the file with four rows, three Spark machines, a door, and a cylinder with finished_stays. Rows
  365, 366 and 368 fall down in front of the door: "90 rows stay outside". Inside: "dbt starts here".
- Bubble: tuan "only finished stays count as revenue. why load the rest?"
- Source: S1, S6.

### `1-04-the-rule-changes`

- Reader gets: a business rule can change. Finished stays are 993,750,000. With confirmed and checked-in stays, revenue is 1,102,400,000.
- Caption: "both plans give linh the same revenue. then linh changes the rule."
- People: linh.
- Drawing: the table of five states with a tick or a cross for the old rule and the new rule, and two sums.
- Bubble: linh "from now on, stays that are confirmed or checked in count too."
- Source: the query above.

### `1-05-who-can-answer`

- Reader gets: ELT changes one line and runs it again over the raw rows. The ETL path dropped those rows and must go back to the source, if it still has them.
- Caption: "the same new line runs on both tables. only one gives the new number."
- People: tuan, an.
- Drawing: the new line in one window, with two arrows down. Left: raw_bookings, four rows, 1,102,400,000.
  Right: finished_stays, row 367 only and three empty places, 993,750,000, "33 rows left outside now count. does the app still have them?"
- Line: `WHERE state IN ('checked_out', 'confirmed', 'checked_in')`
- Bubbles: an "one line. one new run." tuan "i must ask the app again. next time i keep the raw files."
- Source: the query above, S2.

### `1-06-must-not-land`

- Reader gets: personal data (PII) such as passport numbers are often not allowed in the warehouse. Then a small T has to drop or mask it before the load.
- Caption: "but what if a file has passport numbers, and they must not go in?"
- People: an, tuan.
- Drawing: the users file, cut with a dashed line. The passport_no column stays in front of the door. The
  other two columns go in, with all their rows. The table inside says "no passport_no".
- Bubbles: an "if i load first, it is already inside." tuan "so i cut that column before the
  door. all the rows still go in."
- Source: S3.

### `1-07-not-a-job-for-sql`

- Reader gets: photos, odd formats and huge logs are hard work for SQL. Many teams parse them or make them smaller before the load, for example with Spark.
- Caption: "and some files are not tables at all. many teams turn them into rows first."
- People: tuan.
- Drawing: three made-up inputs on the left: a photo, an old text line, a long click log. Each goes through
  one Spark box: "read the size", "split the text", "count per home". On the right each one is a
  small table, and an arrow "load" goes to the warehouse. Grey: "a drawing, not real counts".
- Bubble: tuan "SQL is not made for photos. and we need the counts, not every click."
- S2 says a warehouse can hold photos and documents too, so the page does not say that they need ETL.
  S3 prefers ELT for high-volume, unstructured data, and S2 gives sensor data as a case for ETL. So the page says "many".
- Source: S1, S2, S3, S6, S7.

### `1-08-a-bit-of-both`

- Reader gets: many teams do a small T before the load and the big T after it. Some call this ETLT.
- Caption: "so many teams do both: a small T before the door, a big T behind it."
- People: an, tuan.
- Drawing: the letters E, T, L, T in a row, the first T small, the last one very big. Under the small T: "hide a column,
  split a text line, make a log smaller". Under the big T: "clean the names, join the tables, decide what counts". Line: "business rules wait until here".
- Bubbles: tuan "all 400 bookings still go in." an "so i can still change the rule."
- Source: S2, S3, S8.

### `1-09-tools-are-not-letters`

- Reader gets: a tool is not a letter. Spark can run before the load or after it, and dbt can run on Spark. Ask if the work happens before the load or after it.
- Caption: "linh thinks Spark means ETL and dbt means ELT. not always."
- People: linh, an.
- Drawing: a wall with a door in the middle. Left, before the load: files, Spark, "ETL". Right, after the
  load: raw tables, "dbt sends the SQL", Spark runs it, "ELT".
- Bubbles: linh "the same tool, on both sides?" an "is it before the load, or after? that decides, not the tool."
- Source: S1, S4, S9.

### `1-10-which-one-when`

- Reader gets: most teams can start with ELT. Add a small T first for privacy, size or strange formats. Do the full T first when only checked data is allowed in, or the warehouse is too weak.
- Caption: "load raw first. move work in front of the door only when you must."
- People: an.
- Drawing: three cards under each other, each with a small door, a T on one or both sides, and "take this when".
  - ELT: "raw data is allowed in, and the warehouse is strong enough."
  - small T, then ELT: "something is private, too big, or in a strange format."
  - ETL: "only checked data is allowed in, or the warehouse is too weak."
- Bubble: an "not sure? keep the raw rows somewhere. rules change."
- Source: S1, S3.

### `1-11-what-an-learned`

- Reader gets: ask where the T runs. ETL transforms before the load, ELT after it. Keep the raw rows, and add a small T first only when you must.
- Lines: "both ways do E, L and T. ask where the T runs." / "raw rows in the warehouse let you change a rule
  later." / "private, huge or strange data often needs a small T first."
- In one breath: "ETL transforms the data before the load, and ELT loads it raw and transforms it inside
  the warehouse, so you can change the rules later."
- Source: the pages before.
