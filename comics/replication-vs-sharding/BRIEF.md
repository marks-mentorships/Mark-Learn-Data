# Replication vs sharding

Card text: Replication copies all the data to more machines, for more readers and a spare. Sharding splits the data, for more writes and more room.

Course: `streaming`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

The app is slow on a made-up Monday. tuan (engineer) does not buy anything yet, but looks at who is waiting: people
who ask or people who change something. Copies solve the first half and give a spare. Then the changes grow, and a
copy does not help any more, because it has to write them all too. So the data is split, and the rest of the comic
shows what that costs: a key to choose, pages to move, and a line that can break. 1-10 decides.

One picture comes back: **one ring notebook is one machine with its data**. It has one page per guest.

- Replication is a photocopier: every notebook holds every page.
- Sharding is a pair of scissors: each page goes into one of four notebooks.
- A white slip is a question (a read), a black slip is a change (a write). One machine handles 40 slips a second.
- A small box is one booking.

The drawings are in `kit.js`: `rvBook`, `rvSlip`, `rvTower`, `rvMarks`, `rvCopier`, `rvScissors`, `rvCross`.

Fixed words: "main database" and "copy" (as in ACID vs eventual consistency), "shard" is the part on one machine,
"piece" is a small slice of the data, of which one machine holds many. "Partition" has two meanings: on 1-08 it is a cut
line (the P in CAP), on 1-09 it is the Kafka name for a part, and 1-09 says that these are not the same.

| Page | Main shape | People | The question it leaves open |
| --- | --- | --- | --- |
| 0-01 | photocopier and scissors, side by side | tuan, an, no names | copy it, or split it? |
| 1-01 | a tower of 70 slips on one database | linh, tuan | who waits: people who ask, or people who change? |
| 1-02 | photocopier in the middle, two copies on the right | tuan | what else is a copy good for? |
| 1-03 | two wide panels | tuan, an | do copies help with everything? |
| 1-04 | six towers of slips | linh, tuan | what if there are too many changes? |
| 1-05 | four notebooks in a row, every booking drawn | tuan | why the guest, and not the home? |
| 1-06 | four notebooks in a column, questions left and right | an | what if we need a fifth machine? |
| 1-07 | 391 boxes on top, 20 pieces below | tuan | what if the machines cannot talk? |
| 1-08 | two notebooks and a cut line | bao, an | can i have copies and shards together? |
| 1-09 | a grid of 12 notebooks | linh, tuan | and where do we start? |
| 1-10 | three boxes with "take this when" | an | |
| 1-11 | a short list | an | |

## Data

`bookings.csv` and `booking_events.csv`, checked with DuckDB on 2026-12-25. `B` is `'data/bookings.csv'`.

| Fact | Value | SQL |
| --- | --- | --- |
| Bookings per machine, four machines | 90, 88, 97, 116, and 9 without a guest | `SELECT user_id % 4, count(*) FROM B GROUP BY 1` |
| First guests per machine | 4 8 12, 1 5 9, 2 6 10, 3 7 11 | `SELECT DISTINCT user_id % 4, user_id FROM B` |
| Bookings of guest 5 | 11 (home 4), 44 (home 2), 148 (home 3), 151 (home 20), 253 (home 14), 360 (home 19) | `SELECT id, listing_id FROM B WHERE user_id = 5` |
| Bookings by state | 310 of 400 are checked_out | `SELECT state, count(*) FROM B GROUP BY 1` |
| Home 8, per machine | 7, 11, 11, 7, together 36 | `SELECT user_id % 4, count(*) FROM B WHERE listing_id = 8 GROUP BY 1` |
| From four to five machines | 308 of 391 move, 83 stay | `SELECT count(*) FILTER (user_id % 4 <> user_id % 5), count(user_id) FROM B` |
| Which boxes are black on 1-07 | in the order of `id` | `SELECT string_agg(CASE WHEN user_id % 4 <> user_id % 5 THEN '1' ELSE '0' END, '' ORDER BY id) FROM B WHERE user_id IS NOT NULL` |
| 20 pieces, pieces 16 to 19 go to the new machine | 18 + 16 + 18 + 27 = 79 bookings move | `SELECT user_id % 20, count(*) FROM B WHERE user_id % 20 >= 16 GROUP BY 1` |
| Bookings per machine after that | 72, 72, 79, 89, 79 (not printed) | `SELECT CASE WHEN user_id % 20 >= 16 THEN 4 ELSE user_id % 4 END, count(*) FROM B WHERE user_id IS NOT NULL GROUP BY 1` |
| Booking 45 | guest 9, home 8, booked 2020-01-08 17:47, cancelled 2020-01-09 07:47 | `SELECT * FROM 'data/booking_events.csv' WHERE booking_id = 45` |

Piece p of the 20 lies on machine p % 4. Because 20 is a multiple of 4, that is the same place as `user_id % 4` on
1-05, so both halves of 1-07 start from the same four machines. The 9 bookings without a guest are left out there.

**Made up, and the page says so ("a made-up monday", "what if"):** 60 questions and 10 changes in one second, one machine
that handles 40, and later 40 changes. The towers count a change and a question as the same work, to keep it simple.
The dead main database, the deleted booking 44 and the cut line are made up too.

## Pages

"Reader gets" is the header line of each script. Rows, numbers and SQL come from the table above.

- **0-01-cover.** Reader gets: replication is a photocopier, and every copy holds all the data; sharding is a pair of
  scissors, and each machine holds a part. Title and "copy it, or split it?". Left: three notebooks with guests 1, 2, 3,
  4, 5, 6 ..., "all guests, three times". Right: the page of guest 5 is cut out, and four notebooks hold guests 4 8 12,
  1 5 9, 2 6 10, 3 7 11, "all guests, once".
- **1-01-too-busy.** Reader gets: find out first who keeps the database busy, reads or writes; a bigger machine
  (vertical scaling) comes first, but there is always a biggest one. 60 white slips (reads) and 10 black slips (writes),
  a blue line at 40, the database with one notebook open at guest 5. linh: "do we need a bigger machine?" tuan: "yes,
  first. but there is a biggest one." The notebook lists four of the six bookings of guest 5 and ends with "...".
  Source: MongoDB, "a practical maximum for vertical scaling".
- **1-02-copies.** Reader gets: replication keeps a full copy on other machines; the main database (the primary) takes
  the changes, the copies (read replicas) answer. Caption: "too many questions? use replication: copy the whole
  notebook." 10 changes go in on the left, 30 + 30 questions on the right. tuan: "i write down each change once. the
  photocopier takes it to the others." How late a copy can be stays with ACID vs eventual consistency, and a grey note
  points there. Sources: MongoDB replication, Postgres hot standby.
- **1-03-a-spare.** Reader gets: a copy can take over (failover), but it is not a backup, because a deleted row is soon
  deleted there too. Panel 1: the main database dies, copy 1 takes over, changes not copied yet can be lost. Panel 2:
  booking 44 is deleted in both, and only the notebook of last night still has it. an: "a copy for a broken machine, a
  backup for a mistake. i want both." "Soon", because some systems can delay a copy on purpose (Postgres
  `recovery_min_apply_delay`). Sources: Postgres "High availability" and "Replication" settings.
- **1-04-every-write-everywhere.** Reader gets: copies scale reads, not writes; each copy writes every change and needs
  room for all the data. Towers on Monday: 10, 10 + 30, 10 + 30. With 40 changes: 40, 40, 40, and 60 questions find no
  place. Caption, second line: "every copy writes and stores them all." linh: "so we need a third copy?" tuan: "no. it
  would be full of changes too." Source: the System Design Primer, "writes are replayed to the read replicas".
- **1-05-split-by-guest.** Reader gets: sharding with `user_id % 4` gives 90, 88, 97 and 116 bookings, and nine bookings
  without a guest need a rule of their own; each part is a shard. Page of guest 5, 5 % 4 = 1 ("we have 4 machines"),
  four notebooks with one box per booking, nine loose boxes. The counts under the notebooks are the bookings with a
  guest. "To machine 0" is one possible rule, and it would give machine 0 99 bookings. MongoDB has such a rule: a
  missing key counts as null. tuan: "40 changes? each machine writes about 10." (40 / 4, if they spread well.)
- **1-06-the-key-decides.** Reader gets: the shard key picks the machine; guest 5 asks one, home 8 asks all four; choose
  the key by the question you ask most, and check that it spreads the rows. With the home as the key, the bookings of
  guest 5 are on three machines, but the app cannot know which, so it asks all four. The grey note shows a bad key:
  split by booking state, 310 of 400 bookings, all checked_out, share one machine. The hot key itself is the story of
  streaming 2-03. Sources: MongoDB, "Sharding" (a query with the shard key goes to one shard, others are broadcast) and
  "Choose a shard key" (cardinality and frequency).
- **1-07-one-more-machine.** Reader gets: from four to five machines 308 of 391 bookings move (resharding); with 20
  small pieces only four pieces move, with 79 bookings. Top: 391 boxes, black ones move. Below: 20 pieces, 16 to 19 go
  to machine 4, one from each of the four machines. A grey note beside the boxes says that the 9 bookings without a
  guest are not counted. tuan: "a guest stays in the same piece. only the piece moves." Sources: MongoDB chunks, Redis
  Cluster hash slots, Azure "virtual shards". Kafka is not named here: when a topic gets more partitions, its old
  messages stay.
- **1-08-when-the-line-is-cut.** Reader gets: the CAP theorem; when the line between two copies is cut (a network
  partition), a copy must refuse (consistency) or give an answer that may be old (availability), so "two out of three"
  misleads. Caption: "what if the line to a copy is cut? it can refuse, or risk an old answer." Booking 45 is cancelled
  on the main database, but copy 1 still says booked. The time is real, the cut is made up. The three letters stand
  where they belong: "consistency (C)", "availability (A)", and "network partition (P)" at the cut. bao: "can i have
  both?" an: "yes, while the line works: copy 1 waits for the news. once it is cut, no." This agrees with 1-08 of ACID
  vs eventual consistency: while the line works, waiting gets the new answer and costs only time. No database is called
  CP or AP. Sources: Wikipedia (Brewer in 2012; PACELC: without a cut you still trade waiting against a new answer),
  Kleppmann.
- **1-09-both.** Reader gets: many large systems split the data, and every shard has its own copies; Kafka calls such a
  part a partition, and usually keeps copies of each one. Caption: "copies or shards? you can have both. many large
  systems split, then copy each part." 4 shards with 3 machines each, 12 in all. The arrow goes from the dead main
  notebook to copy 1, as on 1-03. linh: "12 machines for 400 bookings?" tuan: "no! one machine and a spare are plenty."
  One real machine can hold parts of several shards; the page leaves that out. Sources: MongoDB, "each shard must be
  deployed as a replica set"; Kafka introduction, "a common production setting is a replication factor of 3".
- **1-10-which-one-when.** Reader gets: fix slow queries, then a bigger machine, copies for too many reads or a spare,
  shards last. Each box has "take this when". The page says "slow questions" and "the data", because "query" and
  "row" are not explained in this comic. an: "too many changes? then one more copy does not help."
- **1-11-what-an-learned.** Three takeaways and "in one breath", which ends with the order: a bigger machine, copies,
  shards.

## Sources

All opened on 2026-12-25.

- MongoDB: https://www.mongodb.com/docs/manual/sharding/, https://www.mongodb.com/docs/manual/replication/,
  https://www.mongodb.com/docs/manual/core/sharding-choose-a-shard-key/,
  https://www.mongodb.com/docs/manual/core/sharding-set-missing-shard-key-fields/
- Kafka: https://kafka.apache.org/intro
- Redis Cluster: https://redis.io/docs/latest/operate/oss_and_stack/management/scaling/
- Postgres: https://www.postgresql.org/docs/current/high-availability.html,
  https://www.postgresql.org/docs/current/different-replication-solutions.html,
  https://www.postgresql.org/docs/current/hot-standby.html,
  https://www.postgresql.org/docs/current/runtime-config-replication.html
- Azure, sharding pattern: https://learn.microsoft.com/en-us/azure/architecture/patterns/sharding
- System Design Primer: https://github.com/donnemartin/system-design-primer
- CAP: https://en.wikipedia.org/wiki/CAP_theorem,
  https://martin.kleppmann.com/2015/05/11/please-stop-calling-databases-cp-or-ap.html
