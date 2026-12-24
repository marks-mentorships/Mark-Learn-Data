# Single node vs distributed

Card text: Stay on one machine while the work fits its disk and your deadline. Many machines add speed and space, but also a network, a planner and new ways to fail.

Course: `spark`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

The booking history is too big for the memory of one laptop, and bao (sales) wants a cluster. an (analyst) asks
what exactly ran out. First they get more out of one machine: the disk helps the memory, then more cores
help. Then they spread the rows over four machines, and see what is new: rows must move, a machine can be slow
or gone, and more machines help less and less. Page 1-10 decides.

One picture comes back on every page: a desk. One desk is one machine, a node. The desk top is its memory, the
drawers are its disk, and each worker at the desk, a small chip with a face, is one core. A distributed
system is many desks. The helpers are in `kit.js` of this folder.

| Page | Main shape | The question it leaves open |
| --- | --- | --- |
| 0-01 | one big desk above four small desks | which one? |
| 1-01 | one desk, papers fall off | what ran out? |
| 1-02 | three desks side by side | memory ran out. is that the end? |
| 1-03 | one big desk with an open drawer | it works, but slower. how do i get time back? |
| 1-04 | the same desk twice, one core and eight | and when one desk is not enough? |
| 1-05 | four desks and one that adds up | does this work for every question? |
| 1-06 | papers fly from right to left, to one big desk | so rows must travel. what else is new? |
| 1-07 | four lanes to a finish line | can i just add more desks? |
| 1-08 | three time bars | must i build all this myself? |
| 1-09 | a query window, desks behind a wall | how do i decide? |
| 1-10 | three boxes with "take this when" | |
| 1-11 | three takeaways and one sentence | |

Pages without the two people with two bubbles along the bottom: 0-01, 1-02, 1-03, 1-04, 1-05, 1-06, 1-07, 1-10, 1-11.

## Data

From `bookings.csv`, all 400 bookings in every state, checked with DuckDB 2.0.1 on 2026-12-24. The sum is "all
bookings added up", not revenue. The four machines hold the ids 1 to 100, 101 to 200, 201 to 300 and 301 to 400.

| ids | sum of amount_vnd | different guests |
| --- | --- | --- |
| 1 to 100 | 336,100,000 | 43 |
| 101 to 200 | 316,400,000 | 48 |
| 201 to 300 | 306,500,000 | 55 |
| 301 to 400 | 347,100,000 | 56 |
| all together | 1,306,100,000 | 81, not 202 |

- After a move by guest (`user_id % 4`, remainder 1, 2, 3, 0): 20, 21, 20 and 20 different guests, together 81.
- Guest 5 has six bookings, on all four machines: 11 and 44, 148 and 151, 253, 360. After the move all six are on machine 1.
- 9 bookings have no `user_id`. `count(DISTINCT user_id)` does not count them. The pages do not print rows after the move.

Measured numbers from `comics/BRIEF.md` (DuckDB on one laptop, 10 million made-up bookings):

- Which guests booked the same home more than once? No limit: 620 MB of memory, 0.10 s. Limit of 200 MB: 450 MB
  parked on disk, 0.40 s, the same answer. Limit of 50 MB: `Out of Memory Error`. The 200 MB is a limit that was
  set, not the size of the laptop. 620 MB is what the job needs, not the size of the table. The parts do not add up to 620.
- Another, heavier question: 1.2 s with 1 thread, 0.26 s with 8 threads. The same laptop both times.

Calculated, not measured (page 1-08): a job of 100 minutes, of which 10 cannot be split. 10 machines: 10 + 90 / 10 =
19 minutes, 5.3 times faster. 100 machines: 10 + 90 / 100 = 10.9 minutes, 9.2 times faster. It never gets 10 times faster.

## Sources

Opened on 2026-12-24.

- S1, DuckDB: https://duckdb.org/docs/2.0/guides/performance/how_to_tune_workloads . It can process data larger than
  memory by spilling to disk, also when the results in the middle do not fit. "There are some limitations": it can
  still run out of memory, for example with several blocking operators in one query. More threads do not always help.
- S2, Wikipedia: https://en.wikipedia.org/wiki/Scalability . Scale up (vertical): add CPUs, memory or storage to one
  computer. Scale out (horizontal): add nodes. Scaling up avoids harder management and harder programs.
- S3, Spark: https://spark.apache.org/docs/latest/rdd-programming-guide.html . The shuffle brings together the values of
  one key from all partitions. It is expensive: disk, network, and turning data into bytes. Lost work is recovered
  automatically.
- S4, Spark: https://spark.apache.org/docs/latest/cluster-overview.html . A driver schedules tasks on the worker nodes.
- S5, Google, MapReduce paper: https://research.google.com/archive/mapreduce-osdi04.pdf . A straggler is a machine that takes
  unusually long to finish one of the last tasks. Tasks of a machine that failed run again on another one.
- S6, Spark: https://spark.apache.org/docs/latest/configuration.html . `spark.speculation`: a slow task starts a second time.
- S7, Wikipedia: https://en.wikipedia.org/wiki/Amdahl%27s_law . The part that cannot be split limits the speedup.
- S8, Snowflake: https://docs.snowflake.com/en/user-guide/intro-key-concepts . Queries run on massively parallel
  processing (MPP) compute clusters.
- S9, BigQuery: https://docs.cloud.google.com/bigquery/docs/query-overview . A query is split into stages that can run in
  parallel on workers, with a distributed shuffle between them. Other workers watch the progress.
  The pages opened do not use the name MPP, so 1-09 gives that name to Snowflake only.
- S10, Snowflake: https://docs.snowflake.com/en/user-guide/warehouses-considerations . Bigger helps most with large,
  complex queries. For many users at once, add clusters: a bigger one is not made for that.

## Pages

### `0-01-cover`

- Reader gets: a single node is one machine that does all the work. A distributed system is many machines that share it.
- One line of text: "one big desk, or many small ones?"
- Drawing: one big desk with three cores and a high pile of papers. Under it four small desks, one core each, with
  small piles and arrows between the desks.
- Source: S2.

### `1-01-we-need-a-cluster`

- Reader gets: a cluster is a group of machines that work as one. Before you ask for one, ask what the single machine ran out of.
- Caption: "what if we had 10 million bookings? our script opens them all at once."
- People: bao, sales; an, analyst.
- Drawing: one desk, papers with booking numbers fall off on both sides. Labels: "one desk is one machine, a node",
  "desk top: memory", "drawers: disk", "worker: a core". Over the core: "out of memory".
- Bubbles: bao "we need a cluster! many machines!" an "wait. what exactly ran out?"
- Source: S2, S4. The failed script is a "what if". It is not the engine of 1-03.

### `1-02-three-walls`

- Reader gets: a machine can run out of memory, of disk or of time. These are three different problems, and each has its own first fix.
- Caption: "one machine can hit three walls. each wall has its own fix."
- People: nobody.
- Drawing: three columns with a desk each. Memory: the desk top is full. Disk: the drawers do not close. Time: a clock,
  one worker and a queue of papers. Under each "first try": work in pieces, use the drawers / delete old copies,
  buy a bigger disk / read fewer rows, use more cores. Below: "no first try here needs a cluster."
- Source: S1, S2.

### `1-03-memory-is-not-the-end`

- Reader gets: some engines work in pieces and park what does not fit on disk. This is called a spill, and it lets a job finish with less memory than it needs.
- Caption: "bao's wall is memory. so let the worker use the drawers."
- People: an, next to the desk.
- Drawing: a big desk. "200 MB of memory" on the desk top, "450 MB on disk" in the open drawer, two arrows between them,
  "this is a spill". Below, "who booked the same home more than once?" and a table: memory, parked on disk, time, answer.
  620 MB no limit, nothing, 0.10 s, tick / 200 MB our limit, 450 MB, 0.40 s, tick / 50 MB our limit, Out of Memory Error, cross.
  Under it: "too little memory still fails."
- Bubble: an "slower, but the same answer."
- Grey: "measured on one laptop, 10 million made-up bookings".
- Source: S1, measured numbers.

### `1-04-scale-up`

- Reader gets: to scale up is to give one machine more cores, memory or disk. The code stays the same, but 8 cores are usually not 8 times faster.
- Caption: "too slow? first put more workers at one desk."
- People: tuan, engineer, next to the lower desk.
- Drawing: "one heavy question, with 1 core and with 8". A small desk with one core, `SET threads = 1;`, 1.2 s. An arrow down "scale up: a bigger machine: more cores, memory, disk". A wide desk with eight cores,
  `SET threads = 8;`, 0.26 s. "about 5 times faster, not 8".
- Bubble: tuan "the same SQL, only more cores. no new system."
- Grey: "measured on one laptop, 10 million made-up bookings".
- Source: S1, S2, measured numbers.

### `1-05-scale-out`

- Reader gets: to scale out is to add machines. Each one works on its own slice at the same time, and one of them adds up the parts.
- Caption: "one desk is not enough? cut the rows into slices, one per desk."
- People: an, inside the drawing, next to the desk that adds up.
- Drawing: a tall table of ids on top is cut into four. Four desks with their slice and their sum. Four arrows to one desk
  with the total 1,306,100,000, and "scale out: more machines". SQL: `SELECT sum(amount_vnd) FROM bookings;`
- Grey: "our 400 bookings, to keep it small".
- Bubble: an "each desk sends only one number."
- Source: S2, S4, the query above.

### `1-06-counting-guests`

- Reader gets: to count different guests exactly, everything about one guest must meet on one machine. That move over the network is the shuffle, and it is slow.
- Caption: "now count the guests. the desks say 202, but we have only 81."
- People: bao.
- Drawing: "43 + 48 + 55 + 56 = 202" with a cross. The papers of guest 5 travel from desks 2, 3 and 4 in a
  column on the right to desk 1, a big desk on the left, where 11 and
  44 already are: "the shuffle: the rows move over the network", "guest 5 has six bookings, but is one guest". The pile of desk 1 shows only 11 and 44,
  so that no paper is drawn twice. Below: "every guest gets one desk", "after the move: 20 + 21 + 20 + 20 = 81" with a tick.
- Bubble: bao "four desks counted guest 5!"
- Source: S3, the query above.

### `1-07-new-ways-to-fail`

- Reader gets: with many machines one can be slow (a straggler) and one can die. A planner, often called the driver or coordinator, must notice and give the work to another.
- Caption: "what if one desk is slow, and one is gone? somebody must watch them all."
- People: tuan.
- Drawing: four lanes to a finish line. Desk 1 done, desk 2 done, desk 3 half way: "a straggler", "slow. everybody waits.", desk 4 without a
  core: "gone. desk 1 takes over." At the finish the planner core with a list.
- Bubble: tuan "one machine can die too. then the whole job starts again."
- Source: S3, S4, S5, S6.

### `1-08-ten-is-not-ten-times`

- Reader gets: the part that cannot be split sets the limit. If it is a tenth of the job, 10 machines are about 5 times faster and 100 about 9 times. This is Amdahl’s law.
- Caption: "what if a job takes 100 minutes, and 10 of them cannot be split?"
- People: linh, founder; an.
- Drawing: three time bars to scale. 1 machine: 10 + 90 = 100 min. 10 machines: 10 + 9 = 19 min, about 5 times faster. 100
  machines: 10 + 0.9 = 10.9 min, about 9 times faster. The 10 minutes are violet on every bar.
- Bubbles: linh "100 machines, and only 9 times faster?" an "yes. the 10 minutes never get shorter."
- Grey: "calculated with Amdahl’s law, not measured".
- Source: S7.

### `1-09-already-distributed`

- Reader gets: Snowflake and BigQuery run your SQL on a cluster for you, so distributed does not only mean Spark. Snowflake calls it MPP, massively parallel processing.
- Caption: "maybe you already use a cluster. you only see the window."
- People: an, in front of the window; bao.
- Drawing: a query window with `SELECT count(DISTINCT user_id)` / `FROM bookings;` and 81. Under the floor two rooms with
  many desks: "Snowflake" or "BigQuery". Below: "many machines can work on one question, like in Spark." and
  "Snowflake calls it MPP: massively parallel processing."
- Grey: "a drawing, not the real number of machines".
- Bubbles: bao "so a cluster is not always Spark?" an "right. somebody else runs this one."
- Source: S8, S9.

### `1-10-which-one-when`

- Reader gets: stay on a single node while the work fits its disk and your deadline. Then scale up. Go distributed when one machine is too small or too slow, or too many people ask at once.
- Caption: "start with one desk. add desks only when you must."
- People: an.
- Drawing: three boxes with a small desk picture each.
  - single node, "start here": "the data fits on its disk, and the answer comes in time."
  - a bigger node, "scale up": "you need more speed or space, and a bigger machine exists."
  - distributed, "scale out": "it is too big or too slow for one, or too many people ask at once."
- Bubble: an "a cloud warehouse? then somebody runs the many desks for you."
- Source: S1, S2, S8, S10.

### `1-11-what-an-learned`

- Reader gets: ask what ran out: memory, disk or time. Scale up before you scale out, because many machines also bring a shuffle, a planner and new ways to fail.
- Lines: "ask what ran out: memory, disk or time." / "is memory full? the disk can help. one machine can do a lot." /
  "many machines often move rows, need a planner, and fail in new ways."
- In one breath: "a single node is enough while the work fits its disk and my deadline, so i scale up first, and go
  distributed only when one machine is too small, too slow or too busy."
- Source: the pages before.
