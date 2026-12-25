# Full load, incremental, CDC

Card text: One day in an app, copied to the warehouse in three ways: full load, incremental, CDC. See which changes reach the copy, and which never do.

Course: `ingestion`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

A made-up day in the app has four changes. linh (founder) asks if the copy in the warehouse will know about
them. tuan (engineer) tries a full load, then an incremental load. Each one misses something, and the second
one leaves 3,000,000 in linh's report for a booking that is gone. an (analyst) asks how the database itself
remembers what happened. The answer is a diary, the log, and CDC reads it. Then the comic looks into one
event, plays the diary back, shows the price, and decides.

One picture comes back on every page: the thing that carries the day. A photo is a full load, a torn short
list is an incremental load, a diary with rings is the log. The rows 43, 44 and 45 always stand in this order.

"Seen" has one meaning on all pages: did this change reach the copy?

| Page | Main shape | The question it leaves open |
| --- | --- | --- |
| 0-01 | three objects | three ways to see one day? |
| 1-01 | four cards and an old copy | will the copy know? |
| 1-02 | one big photo | must i copy 42 rows that did not change? |
| 1-03 | a query, a table cut by a line, a short list | are two rows enough? |
| 1-04 | two tables side by side | who still knows about 43? |
| 1-05 | inside one cylinder | can we read that diary too? |
| 1-06 | diary on top, four events below | what is inside an event? |
| 1-07 | a two by two grid | is that enough to repair the copy? |
| 1-08 | five small copies, left to right | so why not always CDC? |
| 1-09 | a disk that fills up | how do i decide? |
| 1-10 | three wide cards | |
| 1-11 | the scores of all three | |

## Data

From `bookings.csv`, checked with DuckDB on 2026-12-24: 44 bookings were created before 2020-01-08, and 45
before 2020-01-09, ids 1 to 45 without a gap.

| id | user_id | listing_id | created_at | amount_vnd |
| --- | --- | --- | --- | --- |
| 43 | 12 | 8 | 2020-01-04 09:12 | 3,000,000 |
| 44 | 5 | 2 | 2020-01-04 10:30 | 1,500,000 |
| 45 | 9 | 8 | 2020-01-08 17:47 | 1,800,000 |

Made up, and page 1-01 says so: the column `updated_at` and the four changes of 2020-01-08.

| # | time | change |
| --- | --- | --- |
| 1 | 17:47 | insert 45, pending |
| 2 | 18:00 | update 44, confirmed to checked_in |
| 3 | 21:00 | update 44, checked_in to checked_out |
| 4 | later | delete 43, which was checked_out |

- The app has 44 rows before the day and 44 after it (one more, one less). 42 of them did not change.
- Full load: 44 rows travel. Incremental, `WHERE updated_at > '2020-01-08 00:00'`: 2 rows travel, 44 (21:00)
  and 45 (17:47). After that the copy has 45 rows and the app has 44.
- `updated_at` is 2020-01-04 14:12 for 43 and 2020-01-04 11:30 for 44 before the day.
- Never draw `check_in` next to `state`: the made-up day does not fit the check-in dates of 43 and 44.

| Reached the copy? | 45 is new | 44 checked_in | 44 checked_out | 43 deleted |
| --- | --- | --- | --- | --- |
| full load | yes | no | yes | yes |
| incremental | yes | no | yes | no |
| CDC | yes | yes | yes | yes |

Measured with Postgres 18.7, see `comics/BRIEF.md`: the four events and their order, what an event holds with
the default replica identity and with `FULL`, and 210 MB of log kept after 1 million new rows for a slot nobody
reads.

## Sources

Opened on 2026-12-24.

- S1, Postgres: https://www.postgresql.org/docs/current/wal-intro.html . Changes to data files are written only
  after the log records that describe them. After a crash, changes that are not in the data files yet are
  redone from the log.
- S2, Postgres: https://www.postgresql.org/docs/current/logicaldecoding-explanation.html . A slot is a stream of
  changes in the order they were made. It keeps the log even when nobody is connected, and that uses storage.
- S3, Postgres: https://www.postgresql.org/docs/current/sql-altertable.html . `REPLICA IDENTITY DEFAULT` records the
  old values of the primary key, `FULL` the old values of all columns.
- S4, Postgres: https://www.postgresql.org/docs/current/runtime-config-replication.html .
  `max_slot_wal_keep_size` is -1 by default: slots may keep an unlimited amount of log.
- S5, Debezium: https://debezium.io/documentation/reference/stable/connectors/postgresql.html . The first time it
  connects it takes a snapshot of the tables, then it follows the changes. Watch the slots, because of the disk.
- S6, Debezium: https://debezium.io/documentation/reference/stable/features.html . Log-based CDC captures all
  changes and deletes, with a very low delay, and needs no "last updated" column.

CDC is a wider word. S6 names log-based CDC next to other approaches, such as polling the tables. This comic shows the kind that reads the log, and 1-06
says so.

## Pages

### `0-01-cover`

- Reader gets: a full load is a photo of the table, an incremental load is a short list of newer rows, and CDC reads the diary of every change.
- One line of text: "one day, seen three ways"
- People: nobody.
- Drawing: a photo with 44 rows, a torn list with 44 and 45, an open diary with the four changes. The method name
  stands with each object.
- Source: the data above.

### `1-01-one-day`

- Reader gets: rows in an app are added, changed and deleted all day, and the copy in the warehouse only knows what the last load brought.
- Caption: "a made-up day in the app. four things change."
- People: linh, founder; tuan, engineer; an, analyst.
- Drawing: four cards, two by two, one per change. Below them the warehouse with the copy of last night: 43
  checked_out, 44 confirmed.
- Bubbles: linh "will our copy know all this?" tuan "i can load it in three ways." an "let us test all three."
- Source: the data above.

### `1-02-copy-it-all`

- Reader gets: a full load copies every row again. The copy is right, deletes included, but it cannot say what happened during the day.
- Caption: "a full load takes a new photo of the whole table."
- People: tuan, with a camera.
- Drawing: one big photo with 42 thin grey rows, then 44 checked_out and 45 pending. "44 rows". Under it the
  score strip: yes, no, yes, yes.
- Under the strip: "one photo a night: it never saw booking 44 checked_in."
- Bubble: tuan "right again. but 42 rows are the same."
- Source: the data above.

### `1-03-only-the-new`

- Reader gets: an incremental load asks only for rows with an updated_at after the last load. Here only 2 rows travel.
- Caption: "an incremental load asks: what is newer than last night?"
- People: an.
- Drawing: the table of the app, cut by a line at midnight. A query window. An arrow to the short list with 44 and
  45.
- SQL: `SELECT * FROM bookings` / `WHERE updated_at > '2020-01-08 00:00';`
- Under the list: "only 2 rows travel." and "the new 44 replaces the old one." Not "2, not 44": 44 is also a booking id.
- Bubble: an "good. but the app must set updated_at on every change."
- Source: the data above.

### `1-04-two-things-missed`

- Reader gets: an incremental load misses deleted rows, because a row that is gone has no updated_at. It also misses the steps between two loads, and so does a full load.
- Caption: "after the incremental load, the copy has one row too many."
- People: linh.
- Drawing: the app (44 rows, an empty place for 43) next to the copy (45 rows, 43 still there with 3,000,000).
  The score strip: yes, no, yes, no. "a step between two nights. a full load missed it too." points at the second
  cell. "a row that is gone has no updated_at."
- Bubble: linh "my report still counts 3,000,000 for a booking that is gone."
- Source: the data above.

### `1-05-the-diary`

- Reader gets: a database writes each change to a log before it changes the table files, so it can repair them after a crash. Postgres calls it the write-ahead log, WAL.
- Caption: "how does the database itself remember? it keeps a diary."
- People: nobody.
- Drawing: inside one big cylinder: 1 the diary gets the change of 44, 2 the table file changes later. Below, three
  steps: a crash before step 2, read the diary, repair (redo the change). "WAL: write-ahead log, the name in Postgres."
- Source: S1.

### `1-06-read-the-diary`

- Reader gets: change data capture, CDC, reads the log and turns it into events in order: insert, update, update, delete.
- Caption: "CDC reads the same diary, and tells us every change in order."
- People: an, pointing at the diary. No bubble.
- Drawing: the diary with scribbles, a box "CDC, change data capture", four numbered event cards. "some CDC tools
  work without the log. this one reads it."
- Source: S2, S6, the measured events.

### `1-07-inside-one-event`

- Reader gets: an event says what happened, with the row after it. By default Postgres sends only the key of a deleted row. REPLICA IDENTITY FULL adds the whole old row.
- Caption: "an event can hold the row after, the row before, or both."
- People: tuan.
- Drawing: a grid. Two events (update 44, delete 43), and for each the default and `FULL`. Boxes "before" and
  "after", an empty one says "nothing". Above: "Postgres, by default: no old row. for a delete, only the id." Below
  the SQL: "after this command: the old row too."
- SQL: `ALTER TABLE bookings REPLICA IDENTITY FULL;`
- Bubble: tuan "the id is enough to delete it. to know what we lost, ask for the old row."
- Source: S3, the measured events.

### `1-08-play-it-back`

- Reader gets: start with one full copy, apply the events in order, and the copy is right, deletes included. Keep the events and you keep the history from that day on.
- Caption: "start with one photo. then play the diary back."
- People: linh and an.
- Drawing: five small copies from left to right: the first photo, then the copy after each event. The score strip:
  four times yes.
- Bubbles: linh "and my 3,000,000?" an "gone from the report. keep the events, and you keep the
  history from now on."
- Source: S5, the data above.

### `1-09-the-price`

- Reader gets: Postgres keeps the log until every replication slot has read it. A CDC reader that stops can fill the disk.
- Caption: "what if the reader stops, and nobody sees it?"
- People: tuan.
- Drawing: the disk of the database as a tall cylinder, full of diaries. A bookmark, the slot, near the bottom:
  read pages may go, unread pages must stay. "210 MB after 1 million new rows".
- Note: "measured with Postgres on one laptop, made-up bookings".
- Bubble: tuan "by default, Postgres sets no limit. i need an alarm before the disk is full."
- Source: S2, S4, S5, the measured size.

### `1-10-which-one-when`

- Reader gets: take a full load for a small table, an incremental load for a big table with a good updated_at and no deletes, and CDC when a big table has deletes, or you need every step or fresh data.
- Caption: "start with the simple one. choose again for each table."
- People: an.
- Drawing: three wide cards, each with its small object. full load, "start here": "the table is small. it is
  simple, and the copy is right every time." incremental: "the table is big, updated_at is always set, and rows are
  never deleted, or only marked as deleted." CDC: "a big table has deletes, or you need every step, or a copy minutes old. and
  someone watches the log."
- Bubble: an "small tables by photo, one busy table by diary. that is fine."
- Source: the scores above. S6 for deletes, every change and the short delay, S5 for watching the log.

### `1-11-what-an-learned`

- Reader gets: a full load gets the result right, an incremental load is light but misses deletes, and CDC reads the log and sees all four changes.
- Takeaways: "a full load is a photo: right, but no story." "an incremental load is a short list: light,
  misses deletes." "CDC reads the diary: it sees every change."
- Drawing: the three numbered takeaways, each with its row of four scores. Then an, next to the box "in one breath:".
- In one breath: "a full load copies every row, an incremental load copies only the newer rows, and CDC reads the
  log of the database, so it also sees deletes and every step."
- Source: the scores above.
