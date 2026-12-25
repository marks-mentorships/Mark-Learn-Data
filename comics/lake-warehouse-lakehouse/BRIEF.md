# Lake, warehouse, lakehouse

Card text: A lake keeps any file, a warehouse keeps tables, a lakehouse puts a list on the lake so its files act like tables. Which one for bookings, logs and photos?

Course: `snowflake`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

linh (founder) wants to keep three things: the bookings, the app logs and the room photos. an (analyst)
looks at a warehouse, tuan (engineer) at a lake. The lake takes everything and turns into a swamp. Then a job
stops halfway and the lake gives a number that was never true. A list of files repairs that: this is the
lakehouse. It costs work too, so an and tuan do
not take it yet. Page 1-10 brings the three things of 1-01 to their places.

One picture comes back on many pages. The water is the lake, and files lie in it. The warehouse is a cylinder
with a table inside. The lakehouse is a house on stilts in the water, with a list of files on its wall. `kit.js`
holds these drawings.

| Page | Main shape | People | The question it leaves open |
| --- | --- | --- | --- |
| 0-01 | one landscape: cylinder, water, house on stilts | an on the shore | what is the difference? |
| 1-01 | a table, a log and a photo around a question mark | linh, tuan, an | where does each one go? |
| 1-02 | one big cylinder, two rows outside | an | and things that are not a table? |
| 1-03 | a raft on the water, a file on a fishing line | an on the raft | who remembers what is in there? |
| 1-04 | a full pond with a crooked sign | hoa | can a tidy folder be wrong too? |
| 1-05 | six files under water, one query | linh, tuan | how can a reader see all or nothing? |
| 1-06 | two scenes, one above the other | nobody | what happens to list 1? |
| 1-07 | a wide house with two lists on the wall | linh | does the wall fill up? |
| 1-08 | three chores, top to bottom | tuan with a broom | so is a warehouse simpler? |
| 1-09 | cylinder and house, one arrow between them | linh, an | how do we choose? |
| 1-10 | three boxes with "take this when" | an | |
| 1-11 | a short list and one sentence | an | |

## Data

From `bookings.csv`, checked with DuckDB on 2026-12-24.

| id | user_id | listing_id | created_at | nights | state | amount_vnd |
| --- | --- | --- | --- | --- | --- | --- |
| 237 | 7 | 14 | 2020-04-07 07:47 | 2 | checked_out | 3,700,000 |
| 238 | 39 | 17 | 2020-04-07 10:09 | 1 | checked_out | 400,000 |
| 239 | 31 | 15 | 2020-04-07 17:14 | 4 | checked_out | 3,800,000 |
| 240 | 27 | 11 | 2020-04-07 18:20 | 5 | checked_out | 1,750,000 |
| 241 | 10 | 15 | 2020-04-07 18:36 | 3 | checked_out | 2,850,000 |

- Until the end of 6 April there are 236 bookings, the last one at 21:40. 7 April adds these five: 241.
- April 2020 has 65 bookings, 199,350,000. Without the 4 cancelled ones: 61 bookings, 181,650,000.
- Listing 15 is Rooftop Nest.

Made up, and the page says so or asks "what if": the job that writes one file per booking and stops after three, the
wrong row on 1-02, the file on 1-03 with four
columns and no header line, the log lines, the photo, the file names and the swamp. The job runs at night, after the day is
over: list 1 is from the night after 6 April, list 2 from the night after 7 April.

## Sources

All opened on 2026-12-24.

- S1 [Iceberg spec](https://iceberg.apache.org/spec/): a snapshot gives the complete set of data files of the table at
  one time. Every change makes new metadata and one atomic swap. Writes are never partly visible.
- S2 [Iceberg reliability](https://iceberg.apache.org/docs/latest/reliability/): readers use one consistent snapshot, old
  snapshots stay as history.
- S3 [Iceberg maintenance](https://iceberg.apache.org/docs/latest/maintenance/): expire snapshots, join (compact) small
  files, delete orphan files. An expired snapshot is not available for time travel. A data file goes only when no
  snapshot needs it.
- S4 [Iceberg terms](https://iceberg.apache.org/terms/): the catalog keeps the tables by name, and several engines can share it.
- S5 [Iceberg queries in Spark](https://iceberg.apache.org/docs/latest/spark-queries/): `TIMESTAMP AS OF`.
- S6 [Delta Lake](https://docs.delta.io/) and [Hudi](https://hudi.apache.org/docs/overview/): two other table formats.
- S7 [AWS, what is a data lake](https://aws.amazon.com/what-is/data-lake/): files are stored as they are. Without a catalog
  and oversight the lake becomes a "data swamp".
- S8 [AWS, warehouse, lake and mart](https://aws.amazon.com/compare/the-difference-between-a-data-warehouse-data-lake-and-data-mart/)
  and [Microsoft, data lake](https://learn.microsoft.com/en-us/azure/architecture/data-guide/scenarios/data-lake):
  schema-on-write and schema-on-read, and lower storage cost in a lake.
- S9 [Databricks, lakehouse](https://docs.databricks.com/aws/en/lakehouse/): a lakehouse combines a lake and a warehouse.
- S10 [Snowflake, Iceberg tables](https://docs.snowflake.com/en/user-guide/tables-iceberg): a warehouse can use open tables on
  storage you manage, or do the maintenance itself. Other engines can read these tables,
  and with the [Horizon catalog](https://docs.snowflake.com/en/user-guide/tables-iceberg-query-using-external-query-engine-snowflake-horizon)
  write to them too. Do not write "read only" on a page: it depends on the tool.
- S11 [Snowflake, time travel](https://docs.snowflake.com/en/user-guide/data-time-travel): a warehouse keeps old versions too, 1 day by
  default. [BigQuery](https://docs.cloud.google.com/bigquery/docs/time-travel) has the same, 7 days by default.
- S12 [Snowflake, unstructured data](https://docs.snowflake.com/en/user-guide/unstructured-intro): a warehouse can reach photos as files.
- S13 [Redshift, Iceberg tables](https://docs.aws.amazon.com/redshift/latest/dg/querying-iceberg.html): another warehouse that reads them.
- S14 [Snowflake, semi-structured data](https://docs.snowflake.com/en/user-guide/semistructured-intro): a warehouse can also load JSON
  into one VARIANT column without naming its fields first. So write "usually" with schema-on-write.

Do not write that cloud storage shows old file lists: S2 still says so about S3, but S3 is strongly consistent today
([S3](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html)). The reason on 1-05 is simpler: nothing makes five
files appear together. Do not write "manifest list" on a page: version 4 of the spec, still in development, replaces it.

## Pages

### 0-01-cover

- Reader gets: a warehouse keeps tidy tables, a lake keeps loose files, and a lakehouse is built on the files of the lake. this comic helps you choose.
- Caption: where should your data live?
- People: an
- Drawing: ground with a cylinder, water with loose files, a house on stilts with "the list" over three files.
- Data: rows 237 to 239: id, amount.
- Bubbles: none
- Source: S7, S9.

### 1-01-three-things-to-keep

- Reader gets: data comes in different shapes: a table with columns, a log with lines of text, and photos. first ask what you want to keep, then where.
- Caption: linh wants to keep three things. where does each one go?
- People: tuan, engineer. linh, founder. an, analyst
- Drawing: a bookings table, a pile of logs and a pile of room photos, with arrows to a violet question mark.
- Data: rows 237 to 239. The log and the photo are made up, a grey note says so.
- Bubbles: tuan: a lake takes all three. / an: only one of them is a table.
- Source: data only.

### 1-02-the-warehouse-asks-first

- Reader gets: a warehouse usually wants the columns and their types before the first row comes in. this is called schema-on-write.
- Caption: an tries a warehouse first. it asks what the columns are.
- People: an
- Drawing: a big cylinder with the bookings table, types under the column names in violet. Row 240 goes in, a row with "7 april" and "about 3 million" is sent back.
- Data: rows 237 to 240. The row that is sent back is made up, a grey note says so.
- Bubbles: an: some work first. but then every row has the same shape.
- Source: S8, S14.

### 1-03-the-lake-asks-later

- Reader gets: a lake is cheap storage that takes any file as it is, and somebody decides what it means when they read it. this is called schema-on-read.
- Caption: tuan's lake asks nothing. the questions come when an reads a file.
- People: an on a raft
- Drawing: files drop into the water. an pulls up a file on a fishing line and sees 237, 7, 14, 3700000.
- Data: booking 237: user 7, listing 14. It has 2 nights, so 7 is the guest. The file is made up: the real bookings.csv has a header line and 12 columns.
- Bubbles: an thinks: what is the 7? seven nights, or guest 7?
- Source: S7, S8.

### 1-04-the-swamp

- Reader gets: when nobody writes down what the files are, who owns them and which one is right, a lake turns into a data swamp: cheap to fill, hard to use.
- Caption: what if nobody looks after the lake? months later, hoa needs one number.
- People: hoa, marketing
- Drawing: a pond with reeds, a crooked sign "data swamp, owner: ?", two files called final, three ways to write one date.
- Data: April 2020: 199,350,000 with the cancelled bookings, 181,650,000 without. The files are made up.
- Bubbles: hoa: what did we book in april?
- Source: S7.

### 1-05-half-a-day

- Reader gets: a folder has no "all or nothing". when a job stops after three of five files, a reader counts half a day.
- Caption: tidy names do not help here. tuan's job stops after three of five files.
- People: linh, tuan
- Drawing: the folder bookings/ under water: one old file, three new ones, two dashed. A query on top says 239.
- Data: 236 + 3 = 239. Right would be 236 or 241. The job is made up.
- Bubbles: linh: 239? is the 7th in there or not? / tuan: only part of it. 236 or 241 would be right.
- Source: S1, S2.

### 1-06-the-list

- Reader gets: a table format, such as Iceberg, Delta Lake or Hudi, keeps a list of the files that are the table now. a write swaps the list in one step (atomic), so readers see all of it or none. in Iceberg one such list is a snapshot.
- Caption: a lakehouse hangs a list on the wall. only the files on the list count.
- People: nobody
- Drawing: two scenes. What if the job stops: list 1 is on the wall, a reader counts 236. All five files are there: list 2, a reader counts 241.
- Data: 236 and 241.
- Bubbles: none
- Source: S1, S2, S6.

### 1-07-old-lists-stay

- Reader gets: the old lists stay for a while, so you can read the table as it was yesterday. this is called time travel.
- Caption: list 1 is still on the wall. so linh can look at yesterday.
- People: linh
- Drawing: a wide house with list 1 and list 2, arrows from each list to its files, a grey line over 237 to 241, and a query about yesterday.
- Data: 236 at 2020-04-07 07:00: list 1 was the list of that morning, and booking 237 came in at 07:47.
- Bubbles: linh: that is the number i saw yesterday.
- Source: S2, S5, S11.

### 1-08-the-chores

- Reader gets: files on a lake need care: someone joins the small ones (compaction), removes old lists and files, and runs the catalog that knows which list is the table now.
- Caption: the house does not clean itself. so who does the chores?
- People: tuan with a broom
- Drawing: the house on a deck: the catalog in the roof, lists 1 and 2 crossed out, list 3 in violet. Six files become one. Numbers 1 to 3 link to the text below.
- Data: the same 241 bookings before and after.
- Bubbles: tuan: in a warehouse, most of this is done for you.
- Source: S3, S4, S10.

### 1-09-the-names-blur

- Reader gets: warehouses read open tables and lakes have tables too. so do not ask for the name: ask who manages the files and which engines need them.
- Caption: linh looks at real tools. each one does more than its name says.
- People: linh, an
- Drawing: a cylinder with a table and a photo, a house on stilts with a table, an arrow from the first to the second. Two questions below.
- Data: rows 237 and 238.
- Bubbles: linh: so which name is right? / an: skip the name. ask these two questions.
- Source: S10, S12, S13.

### 1-10-which-one-when

- Reader gets: mostly tables, SQL and a small team: warehouse. photos, logs and raw files: lake. very big tables that several engines share: lakehouse. many teams use a lake and a warehouse together.
- Caption: mostly tables? start with a warehouse. add the lake for the rest.
- People: an
- Drawing: three wide boxes, each with a small picture, the name, "take this when" and two lines.
- Data: rows 237 and 238.
- Bubbles: an: we take two. bookings go to the warehouse, logs and photos to the lake.
- Source: S8, S9 and the pages before.

### 1-11-what-an-learned

- Reader gets: a lake stores any file, a warehouse manages tables, and a lakehouse adds a table format, so the files of the lake act like tables.
- Caption: what an learned
- People: an
- Drawing: three numbered lines and a box that starts with "in one breath:".
- Data: none.
- Bubbles: none
- Source: the pages before.
