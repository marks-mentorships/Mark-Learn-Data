# ACID vs eventual consistency

Card text: With ACID, a booking happens completely or not at all. With eventual consistency, copies catch up a moment later, so two guests can see two answers.

Course: `sql`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

tam books the night of 9 july. One second later wei still sees it as free. linh (founder) asks if that is a
bug. tuan (engineer) and an (analyst) find the answer in two halves. First the booking itself: the four
letters of ACID, on one booking. Then the copies that tuan adds for readers, and the moment in which a copy is
late. Page 1-09 closes the question of 1-01: the screen may be old, the booking may not. Page 1-10 decides.

One picture comes back on most pages: four nights of one home, 6 to 9 july. Only the last box changes, from
`free` to `booked`. With copies, the same four nights stand in each cylinder. Pages 1-03 to 1-05 also share a
row of the letters A C I D with the letters of the page marked. The helpers are in `kit.js`.

| Page | Main shape | The question it leaves open |
| --- | --- | --- |
| 0-01 | two screens side by side | how can both be true? |
| 1-01 | two wide screens on a clock, top to bottom | is it a bug? |
| 1-02 | two tables, one row is missing | how do you keep the two writes together? |
| 1-03 | three possible endings, one crossed out | what if two guests want the same night? |
| 1-04 | two columns of steps, with the guests at the top | what if the database crashes? |
| 1-05 | a story in three steps down a line | and if many people look at once? |
| 1-06 | one cylinder above two, a crowd below | are the copies equal to the main database? |
| 1-07 | a grid of three moments and two databases | must a copy be late? |
| 1-08 | two roads with a clock | which one do i need? |
| 1-09 | one screen, its parts wired to two cylinders | how do i decide? |
| 1-10 | two wide boxes with "take this when" | |
| 1-11 | a short list | |

## Data

Real, from `bookings.csv` and `listings.csv`, checked with DuckDB on 2026-12-24: home 8, Train Street Flat, 900,000 a
night.

| id | user_id | check_in | nights | state | amount_vnd |
| --- | --- | --- | --- | --- | --- |
| 349 | 10 | 2020-07-06 | 1 | confirmed | 900,000 |
| 358 | 45 | 2020-07-07 | 2 | confirmed | 1,800,000 |

So 6, 7 and 8 july are booked and 9 july is free. The guests are users 7 (Tam Hoang) and 3 (Wei Ong).

Made up, so each page that shows it says "what if" or "a made-up day":

- Booking 401: home 8, night 2020-07-09. The table ends at 400.
- The table `nights`: one row per home and night, with the id of the booking. The CSV files have no calendar.
- All clock times and the 1,204 views on 1-09.

## Words

- write: add or change a row. Explained on 1-02.
- transaction: a group of writes that counts as one. Explained on 1-03.
- main database and copy, the same two names on all pages. "read replica" stands once, on 1-06.
- 1-07 says that the C in ACID (the rules hold) is not the consistency of copies (they agree).

## Pages

### 0-01-cover

- Reader gets: one booking, two screens, two answers. ACID protects the booking, and eventual consistency lets a copy show it a moment later.
- People: two guests, no names
- Drawing: two screens show the four nights at 10:00:01. Left: 9 is booked, "booked for you". Right: 9 is free, with a "book it" button.
- Source: made-up booking.

### 1-01-two-screens

- Reader gets: what if a guest books the night of 9 july, and one second later another guest still sees it as free?
- Caption: what if tam, a guest, books 9 july, and a second later wei still sees it free?
- People: linh, tuan, an
- Drawing: a clock line on the left, 10:00:00 and 10:00:01. The screen of tam above the screen of wei.
- Bubbles: "two answers! is this a bug?" / "maybe not. let us first see how a booking is saved."
- Source: made-up event.

### 1-02-two-writes

- Reader gets: a booking is two writes, the booking itself and the night on the calendar, and the app can die between them.
- Caption: one booking is two writes. what if the app dies between them?
- People: tuan
- Drawing: the app on the left, write 1 done, a crash, write 2 not sent. On the right the tables `bookings` (400 is real, 401 made up) and `nights` with no row for 2020-07-09.
- Bubbles: "tam has booking 401, but the night is still for sale. somebody else can buy it."
- Source: Postgres, transactions.

### 1-03-all-or-none

- Reader gets: atomic, the A in ACID: a transaction is a group of writes that happens completely or not at all, so there is no booking without its night.
- Caption: what if both writes go in one transaction? then both happen, or none.
- People: nobody
- Drawing: the letters, A marked. Three boxes with booking 401 and the four nights: both (the app says "booked"), none (tam can try
  again), only one (crossed out).
- Source: Postgres, transactions.

### 1-04-rules-and-turns

- Reader gets: consistent, the C: a rule such as "one night, one booking" holds after each change, once it is set in the database (a unique constraint). isolated, the I: two guests in the same second do not see each other’s half-done work.
- Caption: what if two guests want 9 july at once? the rule lets only one in.
- People: tam and wei, inside the drawing
- Drawing: the letters, C and I marked. Two columns of steps under the guests, the rule between them, the four nights at the end. The rule refuses the second booking, isolation only hides unfinished work.
  Two grey lines say so: by default Postgres only hides unfinished work, and without the rule both bookings go in.
- Source: Postgres, unique checks and isolation. Run on 2026-12-24 in Postgres 18, see Sources.

### 1-05-it-stays

- Reader gets: durable, the D: once the app says "booked", a crash does not lose it, because the change is already in a log on disk, the write-ahead log (WAL).
- Caption: the app says "booked" to tam. what if the database crashes right after?
- People: an, tuan
- Drawing: the letters, D marked. A clock line with three moments, and the log on disk that stays the same: 10:00:00, 10:00:05, 10:02:00.
- Bubbles: "and if the disk itself breaks?" / "then a copy on another machine helps."
- Source: Postgres, transactions and WAL.

### 1-06-copies-for-readers

- Reader gets: one database gets busy with readers, so tuan adds read replicas: copies that only answer readers. each change still goes to the main database.
- Caption: many people look, few people book. so tuan adds copies that only answer.
- People: tam and eight readers, inside the drawing
- Drawing: the main database above two copies, all with the same four nights. tam sends a booking to the main database, the readers ask the copies.
- Source: Postgres, hot standby.

### 1-07-the-copy-is-late

- Reader gets: a change reaches the copy a moment later. until then the copy gives the old answer. this is eventual consistency, and it is not the C in ACID.
- Caption: what if the copy is two seconds late? then wei gets the old answer.
- People: wei, inside the drawing
- Drawing: two cylinders and three moments. The main database says booked three times, the copy says free, free, booked. Below, the two meanings of consistency.
- Source: Postgres, hot standby and standby servers. Vogels for the definition and for the C.

### 1-08-wait-or-answer

- Reader gets: with copies you choose. synchronous: a write waits until the copy shows it too (remote_apply in Postgres). asynchronous: the app answers now, and a reader can get an old number.
- Caption: with copies you choose: wait until they agree, or answer now.
- People: tuan
- Drawing: two boxes with the same three steps in another order. Wait: main database, copy shows it, tam is told, and after that no old answers. Answer now: main database, tam is told, copy.
- Bubbles: "Postgres answers now, unless you tell it to wait. DynamoDB lets you choose for each read."
- Source: Postgres, standby servers (`remote_apply` for the left box: with plain `on` the commit waits only for the disk of
  the copy, so a reader can still get the old answer. The default for the right box). DynamoDB, read consistency.

### 1-09-what-can-wait

- Reader gets: payments and bookings cannot wait, so they go to the main database. view counts, search results and dashboards can come from a copy that is a little late.
- Caption: so is it a bug? no. the screen may be old, the booking may not.
- People: linh, an
- Drawing: the screen of wei. The views (1,204, made up) and the nights come from the copy. The button asks the main database, which refuses.
- Bubbles: "so nobody can book a night twice." / "and my dashboard may be a bit late."
- Source: it follows from 1-04 and 1-07.

### 1-10-which-one-when

- Reader gets: money, stock and seats: ACID on the main database. counts, feeds and reports: a copy that catches up. many apps use both.
- Caption: ask one question: what does a wrong answer cost?
- People: an
- Drawing: two wide boxes, each with a cylinder, "take this when" and examples.
- Bubbles: "many apps use both. bookings go to the main database, view counts come from a copy."
- Source: it follows from 1-03 to 1-09.

### 1-11-what-an-learned

- Reader gets: ACID: a change happens completely or not at all, and it stays. eventual consistency: a copy agrees a moment later. use the copy where a late answer is fine.
- People: an
- Drawing: three takeaways and the box "in one breath:".
- Source: the pages before.

## Sources

- All-or-nothing, half-done work is hidden, a finished change is on disk before the database reports it:
  [Postgres, transactions](https://www.postgresql.org/docs/current/tutorial-transactions.html).
- The SQL standard has a level that allows a reader to see unfinished work, and Postgres does not allow it on any level.
  The default level is Read Committed: [Postgres, isolation](https://www.postgresql.org/docs/current/transaction-iso.html).
- The second insert of the same key waits for the first transaction, then fails:
  [Postgres, unique checks](https://www.postgresql.org/docs/current/index-unique-checks.html).
- Two sessions insert home 8, night 2020-07-09 at once, in Postgres 18 on default settings (Read Committed). With
  `UNIQUE (home, night)` the second waits, then fails with `duplicate key value`. Without it nobody waits, and both
  rows are stored. In both runs the unfinished row was invisible to the other session.
- First the log on disk, then the tables. After a crash the log brings the change back:
  [Postgres, WAL](https://www.postgresql.org/docs/current/wal-intro.html). This is the default of
  [synchronous_commit](https://www.postgresql.org/docs/current/runtime-config-wal.html).
- A copy accepts no writes, and it is "eventually consistent with the primary":
  [Postgres, hot standby](https://www.postgresql.org/docs/current/hot-standby.html).
- Copies are asynchronous by default, "typically under one second" behind. With `remote_apply` a commit waits until
  readers of the copy can see it. If that copy is down, the commit can wait for a very long time:
  [Postgres, standby servers](https://www.postgresql.org/docs/current/warm-standby.html).
- If no new change comes, all readers get the last value in the end. The C in ACID is "a different kind of
  consistency guarantee": [Werner Vogels, Eventually Consistent](https://www.allthingsdistributed.com/2008/12/eventually_consistent.html).
- DynamoDB lets you choose for each read of a table (not of a global secondary index). The default is eventually consistent, at half the cost of a strongly
  consistent read: [DynamoDB, read consistency](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.ReadConsistency.html).
