# Index, partition, cluster

Card text: All three let a query read less: an index finds a few rows, a partition skips pieces you cut yourself, and clustering keeps alike rows together.

The shared rules are in `comics/BRIEF.md`. This file holds the story, the data and the sources of this comic.

## The picture

The table is a cabinet. A drawer is one piece of the table, and a pulled-out drawer with a dark inside was read.
The helpers `drawer()` and `cabinet()` are in `kit.js` in this folder.

| Page | Main shape | People | The question it leaves open |
| --- | --- | --- | --- |
| 0-01 | three cabinets, one open drawer each | an | |
| 1-01 | two walls of small boxes | tuan, an | is slow always an index? |
| 1-02 | a sorted list with arrows to ten rows | an | so why is it not always used? |
| 1-03 | two ways, one above the other | the planner | then an index on every column? |
| 1-04 | one booking into five lists, two bars | tuan | and in the warehouse? |
| 1-05 | a cabinet inside a cylinder | an | can i choose the drawers? |
| 1-06 | a tall cabinet and what is in one drawer | an | why not a drawer per guest? |
| 1-07 | 81 tiny drawers, 8 big ones | hoa, tuan | how do i find a guest or a city then? |
| 1-08 | bars from the first to the last city | an | does it help every question? |
| 1-09 | a table of nine small cabinets | nobody | so which one do i take? |
| 1-10 | three cards and a short checklist | an | |
| 1-11 | a short list and a box | an | |

## Pages

- **0-01-cover**. Reader gets: three ways to make a query read less: an index, a partition, and clustering. Line: "three ways to read less".
- **1-01-it-works**. Reader gets: without an index the database reads the whole table (a full scan) to find the bookings of one guest; with an index it reads a few pages. Caption: "each guest who opens my bookings makes Postgres read the whole table." Data: 147,800 pages and 13 pages (3 of the index, 10 of the table), so 13 boxes are black, and the grey note says which. tuan: "see? slow means index." an: "always?" Source: measured.
- **1-02-a-sorted-list**. Reader gets: an index is a second, sorted list (a B-tree) that points to the rows, like the word list at the back of a book. Caption: "an index is a second list. it is sorted, and it points to the rows." Data: bookings 43 to 52. Guest 12 has 43 and 52 among them (7 in all 400). an: "like the last pages of a book: look up the word, go to the page." Source: S1, S2.
- **1-03-the-planner-says-no**. Reader gets: when a question needs most of the rows, the planner of Postgres ignores the index and reads the whole table from start to end (a sequential scan), because that is cheaper. Caption: "linh, founder, adds up the money of finished stays. Postgres does not use the index on state." Data: 147,800 pages and 0.46 s; forced to use the index 154,469 pages and 0.64 s; 78% of the rows are checked_out. The forced way reads the list and then still all pages, so the drawing shows no running back and forth. The planner: "78% of the rows match. they are in every drawer." Source: measured, S3.
- **1-04-not-free**. Reader gets: an index is not free: every new booking is also written into every index, so the same load took 1.9 seconds without extra indexes and 12 seconds with four. Caption: "so an index on every column? then each new booking is written into every list too." Data: booking 360 (guest 5, home 19, 2020-06-06 12:39, confirmed) next to the smaller or larger values that were in the table before it: 358 (jun 5, 22:27) and 359 (jun 6, 11:11). Before booking 360 no booking is pending, so confirmed is the last state in the list. The four indexes are on user_id, listing_id, created_at and state. The primary key is an index too, so the page says "no extra index". tuan: "so i keep only the ones we really use." Source: measured, S4.
- **1-05-no-such-button**. Reader gets: a normal Snowflake table comes without an index: it is already cut into blocks (micro-partitions), knows the smallest and largest value in each, and skips the blocks that cannot match (pruning). Caption: "an wants the same index in the warehouse. a normal Snowflake table comes without one." Data: the 400 bookings in blocks of 50, see below. an: "february 10? only one label fits." The size is before compression. The page says that the Enterprise edition can add an index. Source: S5, S6, S7.
- **1-06-cut-by-day**. Reader gets: a partition cuts the table by a column you choose, so a question about one day opens one piece (partition pruning). Caption: "in BigQuery, tuan can choose the cut. one drawer for each day." Data: bookings 103 to 109 of 2020-02-10, 12,750,000 together. The grey note says that a real drawer holds more than 7 bookings. an: "one question about one day. the other drawers stay shut." Source: S8.
- **1-07-too-many-pieces**. Reader gets: cut by guest and you get a heap of tiny pieces, and BigQuery stops at 10,000 partitions in a table: cut by something people filter on, and keep each piece big. Caption: "hoa wants one drawer for each guest. that is a heap of tiny drawers." Data: 81 guest ids with 1 to 12 bookings (9 bookings have no guest id), 8 months with 12 to 79. 10,000 days are 27 years. hoa: "but i always ask about one guest." tuan: "cut into big drawers. then sort inside." Source: S8, S9.
- **1-08-neighbours**. Reader gets: clustering keeps alike rows close together, so each block has a narrow smallest and largest value (min and max) and most blocks are skipped. Caption: "linh asks about Da Nang. keep each city together, and most drawers stay shut." Data: first and last city of each block, before and after sorting by city, see below. an: "now a drawer holds one or two cities, not all six." Source: S10, S11.
- **1-09-the-filter-decides**. Reader gets: each of the three mostly helps questions that filter on its own column, and a function around that column may switch the help off. Caption: "each one mostly helps questions that filter on its own column." Data: nine counts, see below. Each column names its engine, because the labels with the first and last date of 1-05 belong to Snowflake; Postgres does not have them on a normal table without an extra index. "Mostly", because an index also helps joins, sorting and unique values, and clustering also helps sorts and some joins. Source: S1, S6, S12, S16.
- **1-10-slow-checklist**. Reader gets: an index when an app looks for a few rows, a partition when a big warehouse table is asked by date, clustering when it is asked by city or guest. Still slow? Fewer columns, a filter on the partition or cluster column, a join that multiplies rows, a summary table, and a bigger engine last. Caption: "what do people filter on? that picks the tool." Three cards with "take this when", then the checklist. The price of an index is measured for new rows only (1-04). In Snowflake nobody cuts by hand, so the partition card says to cluster by date there. An app looks for one guest with an index; a big warehouse table is clustered by guest. That the bigger engine comes last is our advice. Source: S8, S10, S11, S13, S14, S15.
- **1-11-what-an-learned**. Reader gets: an index for a few rows in the app, a partition for a big warehouse table by date, clustering for a big one by city or guest, and nothing for a small table. Lines: three takeaways, then "in one breath: all three let a query read less: an index finds a few rows, a partition skips the pieces i cut myself, and clustering keeps alike rows together, so the engine can skip blocks."

## Data

From `bookings.csv`, joined to `listings.csv` and `cities.csv`, checked with DuckDB on 2026-12-24. The measured
numbers are in `comics/BRIEF.md`. They come from another table with 10 million made-up rows: guest 12 of the 400
bookings is not the measured guest.

Eight blocks of 50 bookings in the order of `id`, which is also the order of `created_at`:

| Block | First day | Last day | First city | Last city | Guest 12 |
| --- | --- | --- | --- | --- | --- |
| 1 | nov 5 | jan 11 | Da Lat | Singapore | 5 |
| 2 | jan 13 | feb 9 | Da Lat | Singapore | 1 |
| 3 | feb 9 | mar 2 | Da Lat | Singapore | 1 |
| 4 | mar 4 | mar 23 | Da Lat | Singapore | 0 |
| 5 | mar 23 | apr 13 | Da Lat | Singapore | 0 |
| 6 | apr 14 | may 9 | Da Lat | Singapore | 0 |
| 7 | may 9 | jun 2 | Da Lat | Singapore | 0 |
| 8 | jun 2 | jun 29 | Da Lat | Hoi An | 0 |

The same rows sorted by city, then `id`: Da Lat; Da Lat to Da Nang; Da Nang to Hanoi; Hanoi; Hanoi to Ho Chi Minh
City; Ho Chi Minh City to Hoi An; Hoi An; Hoi An to Singapore.

Drawers opened on 1-09. Postgres: the drawers that hold a match, in the order of `id`; without a fitting index it
reads all eight. BigQuery: one drawer is one month. Snowflake: by the smallest and largest value of each drawer.

| Question | Postgres, index on user_id | BigQuery, partition by month | Snowflake, clustered by city |
| --- | --- | --- | --- |
| guest 12 | 3 (blocks 1, 2, 3) | 8 | 8 |
| 2020-02-10 | 8 | 1 (february) | 7 (all but block 4) |
| Da Nang | 8 | 8 | 2 (blocks 2, 3) |

## Sources

Opened on 2026-12-24.

- S1, Postgres: https://www.postgresql.org/docs/current/indexes-expressional.html . An index can hold the result
  of a function, so a function does not always stop an index.
- S2, Postgres: https://www.postgresql.org/docs/current/indexes-types.html . `CREATE INDEX` makes a B-tree, for
  equality and ranges on sorted data.
- S3, Postgres: https://www.postgresql.org/docs/current/using-explain.html . The planner picks the cheapest plan it
  expects. Fetching rows one by one costs much more than reading them in order.
- S4, Postgres: https://www.postgresql.org/docs/current/indexes-intro.html . The system keeps an index in step with
  the table, and this "adds overhead to data manipulation operations".
- S5, Snowflake: https://docs.snowflake.com/en/user-guide/search-optimization/secondary-indexes . A standard table
  can have secondary indexes, in the Enterprise edition, billed with search optimization. They map values to
  micro-partitions. They are for selective lookups and ranges.
- S6, Snowflake: https://docs.snowflake.com/en/user-guide/tables-clustering-micropartitions . Micro-partitions are
  made by themselves, hold 50 to 500 MB before compression, and keep the range of values of each column. Not every
  filter can prune.
- S7, Snowflake: https://docs.snowflake.com/en/user-guide/tables-hybrid . Hybrid tables have indexes.
- S8, BigQuery: https://docs.cloud.google.com/bigquery/docs/partitioned-tables . Partition by a date, time or integer
  range column, by hour, day, month or year. Cluster instead when a partition holds less than about 10 GB.
- S9, BigQuery: https://docs.cloud.google.com/bigquery/quotas . At most 10,000 partitions in a table.
- S10, BigQuery: https://docs.cloud.google.com/bigquery/docs/clustered-tables . Blocks are sorted by the clustered
  columns, and a filter on them skips blocks. Tables or partitions larger than 64 MB are likely to benefit.
- S11, Snowflake: https://docs.snowflake.com/en/user-guide/tables-clustering-keys . Clustering costs credits and is
  best for tables of multiple terabytes with selective questions. For questions by date, the date
  column is a good clustering key. "Big" on 1-10 leaves room for both.
- S12, BigQuery: https://docs.cloud.google.com/bigquery/docs/querying-partitioned-tables . Keep the partition column
  alone on one side of the comparison, or wrap it only in a supported function.
- S13, BigQuery: https://docs.cloud.google.com/bigquery/docs/best-practices-performance-communication . Ask only for
  the columns you need. Store results in a table and query that.
- S14, BigQuery: https://docs.cloud.google.com/bigquery/docs/best-practices-performance-compute . Avoid joins that
  give more rows out than came in.
- S15, Snowflake: https://docs.snowflake.com/en/user-guide/performance-query-warehouse-size . A larger warehouse can
  make a query faster, and costs more.
- S16, BigQuery: https://docs.cloud.google.com/bigquery/docs/querying-clustered-tables . A clustered column inside a
  function in the filter stops block pruning. The function on 1-09 is such a case.
