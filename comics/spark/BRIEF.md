# Comic brief: "learn spark, drawn"

A 48-page comic for the course Learn Spark.
It is one comic in a series. The first one is `comics/analytics-stack/`: same format, same cast, same company.
The format follows a picture-book comic: portrait pages, one panel per page, a big narration line at the top,
stick people talking in speech bubbles, lots of white space, one beat per page. The drawing style is Mark's own
(the `draw-like-me` kit): ink on white, rough.js, Architects Daughter handwriting, a violet highlighter and one blue accent.

You do not need to read the course. Everything a page shows is in this brief.
Do not add numbers, code, screen output or product claims that are not here.

## Files

- Page scripts: `comics/spark/src/<chapter>-<NN>-<slug>.js`, e.g. `comics/spark/src/2-05-two-stages.js`.
  `<chapter>` is the digit 1 to 4 for chapters, 0 for the front matter, 5 for the epilogue.
- Each script writes `comics/spark/images/<same name>.png`. The PDF binds the PNGs in file-name order.
- Every script starts with these four header lines:

```js
// size: 1500x2000
// out: comics/spark/images/2-05-two-stages.png
// kit: tools/comic-kit.js
// Reader gets: <the "Reader gets" sentence of the page list below>
```

- Work in the worktree, not in the main `learn-data` checkout. Render only your own files, with Node 22 (the default `node` is 18, which Playwright refuses):

```sh
cd learn-data   # the repo root
~/.nvm/versions/node/v22.23.2/bin/node tools/render.mjs comics/spark/src/2-*.js
```

  `tools/node_modules` is already installed in this worktree. If it is missing, run this once:
  `(cd tools && PATH=~/.nvm/versions/node/v22.23.2/bin:$PATH npm ci)`.

  Never run `tools/render.mjs` with no arguments: that re-renders every deck and comic.

- The template to copy is `comics/analytics-stack/src/0-02-cast.js` (its PNG is `comics/analytics-stack/images/0-02-cast.png`).
  Read two or three other pilot pages too. `comics/analytics-stack/src/2-06-why-a-warehouse.js` shows how to draw small tables.

## Helpers

From `tools/render.mjs` (see `tools/README.md`): `rect ell line curve arrow highlight text
signature person lines cyl frame`, colours `INK GREY BLUE VIOLET`, canvas size `W H`.

From `tools/comic-kit.js` (read it, it is short):

| Helper | Use |
| --- | --- |
| `cCaption(s, y, {size, maxW})` | Narration at the top of the page. Wraps by itself. Returns the y below it. |
| `cBubble(s, cx, cy, {to, size, maxW, think})` | Speech bubble with a tail to `to`. `think:true` for a thought. |
| `cLabel(s, x, y, {side})` | A short dash and a name next to a person: `cLabel('an', x, y)`. |
| `cChapter(label, title, sub)` | The top of a chapter opener page. Returns the y below it. |
| `cWrap(s, maxW, size)` | The wrapping the others use, for your own multi-line text. |

Do not redeclare any helper or kit name in a page (it throws "already declared"). Do not edit
`render.mjs`, `comic-kit.js`, this brief, or another chapter's files. If you need a small helper, declare
it inside your page with a name nobody else uses. Browser globals clash too: never declare `top`, `window`, `document` or `location`.

## Page rules

1. 1500x2000. One beat per page. Most pages: a caption at the top (1 to 3 lines, size 60 to 70),
   a scene with one to three people, and one to three speech bubbles.
2. People only via `person()`. Typical scale `s` 0.6 to 0.85, ground line `gy` about 1550 to 1800. On pages with a lot
   of code or data, go down to `s` 0.5 to 0.6 and `gy` about 1850. The figure's hair top is at `gy-790*s`; point bubble tails there.
3. Keep every bubble tail at least 80px long (space between the oval's edge and `to`), or it vanishes.
   Bubbles never cover a face or another bubble. At most 15 words per bubble.
4. Label each speaking person with `cLabel` or a name under the feet, unless the caption names them.
5. Words are lowercase sentence case (code, table and column names keep their casing). Smallest
   text 38px. Captions 60 to 70px, bubbles 44 to 52px.
6. Real data on screens and papers: draw the rows, numbers and code. They must match "Sample data" and the page list below, character for character.
7. One violet `highlight()` per page at most, behind the data that matters (never on a person),
   drawn before the ink on top of it. At most one `BLUE` accent (one arrow or circle). The page list names both.
   A chapter opener gets its violet swipe from `cChapter`, so add no other.
8. No logos: write a tool name by hand in a rough box. No text copied from any book or from the Spark docs.
9. Every page ends with `signature()`; keep the bottom-right corner clear for it.
10. A chapter is: an opener page (`cChapter`, then a small doodle), 9 story pages, and a last
    page "what an learned" that recaps the chapter's key ideas in 5 short lines.
11. Code: at 38px one line holds about 60 characters across the full page. The code in this brief is already broken into lines that fit.
    Keep those line breaks. Leading spaces are kept by `lines()`, so plan trees keep their steps. `...` marks a part left out on purpose: draw the three dots.
12. Quotes in code are straight quotes (`"`). In bubbles, use a curly apostrophe (`\u2019` in the script).

Default layout for a story page: caption from y 150; the screen, table or diagram from about y 300 to 1050;
bubbles from about 1100 to 1300; people below. Change it when a page needs something else.

## Story

This comic continues the series. In the first comic, an joined the homestay booking app as its first data hire and learned to
put bookings in a warehouse and model them. The bookings table (100M rows) lives there and works well.

Now linh has a new question: which city gets many views but few bookings? The views are not in the warehouse. The app writes every
page view to a log, `events`, as plain parquet files: 8 files, about 2.6 GB each, about 20 GB in all. An tries to open the log with
pandas on her laptop. Pandas loads everything into memory at once, and it fails. So an has to learn Spark, which works on a
big dataset piece by piece and can spread the pieces over many machines.

Be honest about the setup: the cluster in chapter 3 is a **practice cluster**, five containers on one laptop. It does not add hardware.
It behaves like a real cluster, so an can learn on it. Never claim that containers made the laptop faster.

The cast. All people are `person()` stick figures, so they look alike: label who is who.

| Name | Role | Who they are in this comic |
| --- | --- | --- |
| an | analyst | The main character. Learns Spark one idea at a time. |
| tuan | engineer | Built the app, and knows how machines work. Asks sharp questions and explains the hardware. |
| linh | founder | Asks the question that starts it all, and gets the answer in the epilogue. Not technical. |
| hoa | marketing lead | Chapter 3: wants a quick count while an's long job runs. |
| bao | sales lead | Chapter 4: wants the amount paid for each booking, which needs big joins. |

The arc:

1. **one big job, many small pieces** (course stage 0, first half). An's script runs out of memory. She learns how Spark splits data into partitions, waits until it must work, and runs one task per partition.
2. **when rows have to move** (stage 0, second half). Counting views by city means rows must meet. An learns the shuffle, stages, lineage, and then the friendlier DataFrame, and reads her first plan.
3. **a real cluster** (stage 1, first half). The code works on a small sample. An sends it to a practice cluster, sizes the executors, shares them, and lets Spark skip and remember work.
4. **make it fast** (stage 1, second half). The job runs, but slowly. An tunes one thing at a time: aggregation, partition size, cores, memory, and four ways to join.

Each chapter stands on its own. Each opener names where the last one ended.

## Sample data

The course uses Spark 4.0.0 (`apache/spark:4.0.0` image, `pyspark==4.0.0`). Its big tables are the TPC-H benchmark's `lineitem` and `orders`.
The comic swaps them for the company's own `events`, `bookings`, `payments` and `listings`. Commands, settings, ports, container names and
folder names are the course's own. The small results and plans below were run on Spark 4.0.0. Copy them exactly.

### The view log: `events`

8 parquet files, `0000.parquet` to `0007.parquet`, about 2.6 GB each, about 20 GB in all, about 480 million rows.
In the containers it is the folder `/opt/spark/work-dir/data/events`.
Columns on pages: `city`, `seconds` (time spent on the page), `device`, `event_type`.

**The six-row sample.** It always sits in 3 partitions, in this order:

| partition 1 | partition 2 | partition 3 |
| --- | --- | --- |
| Hanoi, 40 | Da Nang, 30 | Hanoi, 60 |
| Hanoi, 20 | Da Nang, 50 | Hoi An, 10 |

Totals: Hanoi 3 views, 120 seconds. Da Nang 2 views, 80 seconds. Hoi An 1 view, 10 seconds. In all 6 views.

```python
views = [("Hanoi", 40), ("Hanoi", 20), ("Da Nang", 30),
         ("Da Nang", 50), ("Hanoi", 60), ("Hoi An", 10)]
rdd = spark.sparkContext.parallelize(views, 3)
```

### Three booking rows (43 and 44 are the first comic's rows)

`bookings` (100M rows in all):

| id | user_id | listing_id | created_at |
| --- | --- | --- | --- |
| 43 | 12 | 8 | 2020-01-04 |
| 44 | 5 | 2 | 2020-01-04 |
| 45 | 7 | 2 | 2020-01-05 |

`payments` (one row per paid booking, so almost as big as `bookings`). Booking 45 is not paid yet, so it has no row:

| booking_id | amount |
| --- | --- |
| 43 | 60 |
| 44 | 35 |

`listings` is small: 5,000 rows, less than 1 MB. Listing 2 is in Hanoi, listing 8 is in Da Nang.

An inner join of bookings and payments gives two rows: `43, 8, 60` and `44, 2, 35` (id, listing_id, amount). Booking 45 drops out.

### Settings and numbers

| What | Value |
| --- | --- |
| default size of an input partition | `spark.sql.files.maxPartitionBytes` = 128 MB |
| default number of partitions after a shuffle | `spark.sql.shuffle.partitions` = 200 |
| default size limit to broadcast a table | `spark.sql.autoBroadcastJoinThreshold` = 10 MB |
| 20 GB log in 128 MB pieces | about 160 tasks |
| 20 GB log in 256 MB pieces | about 80 tasks |
| memory for work in one executor | (executor memory - 300 MB) x 0.6 |
| 2g executor | about 1049 MB for work: about 524 MB per task with 2 cores, about 262 MB per task with 4 cores |
| 4g executor | about 2278 MB for work: about 1139 MB per task with 2 cores |

### Facts to keep straight

These correct common mistakes, some of them in the course text. If a caption or drawing would break one, follow this list.

- **Number of executors.** The practice cluster uses Spark's standalone manager. There, `spark.executor.instances` does not set the count. Two workers with 4 cores and 4 GB each give **four** executors of 2 cores and 2g. `spark.cores.max` = 4 is what limits it to two. Never draw `spark.executor.instances` or `--num-executors`.
- **Page 3-08 has no `spark.cores.max`.** With it still at 4, the job could never grow past 2 executors.
- **Saving in buckets (4-10)** is not a shuffle. Each task sorts its own rows into bucket files, so a table can have more than 5 files. Say "5 buckets", never "5 files".
- **Cores and memory pages (4-04, 4-05)** show the inside of **one** executor. Do not claim anything about the whole cluster's speed.
- **Shares of memory** are "about": they hold when every slot is busy.
- **`AQEShuffleRead` sits above `Exchange`** in the final plan. It does not replace it.
- **The hash join's plan name is `ShuffledHashJoin`**, and it shows in the final plan, after the job ran.
- **A bucket join has no `Exchange`, but still has the `Sort` steps.**
- **`SortAggregate`** comes from text in the *value* you aggregate (`min("device")`). Grouping *by* text (`city`) is fine.
- **A pushed filter** lets the reader skip chunks of a file that cannot match. The plan still has a `Filter` step. Never say "other rows are never read".
- **`cache()`** keeps a DataFrame in memory first, and on disk if it does not fit. It stores nothing until the next action.
- **Cluster managers** in Spark 4: standalone, YARN, Kubernetes. Not Mesos.
- **No running times.** Never write seconds or minutes for a job, and no "10x faster".

These are in the course but have no page: `textFile`, `flatMap`, the five RDD properties, `spark.task.cpus`, off-heap memory, memory overhead,
`fairscheduler.xml` weights and `minShare`, the external shuffle service, cost-based optimization, code generation, `persist()` storage levels, skew joins, the Hive metastore, `bench tpch gen`. Do not add them to a page.

Never print a repository address or any link to the Spark course. The course is shared on request only.

## Page list

48 pages. "Caption" is the narration idea: keep the meaning, small changes to fit are fine. Bubble lines are final.

### Front matter

#### 0-01-cover.js
- **Reader gets:** this is a comic about learning spark: one big pile of data is cut into pieces, and many workers handle the pieces at once.
- **Caption:** title "learn spark," on one line and "drawn" on the next, size 112; under it, in grey, "a comic in four chapters".
- **On the page:** an, `s` about 0.5, lower right.
- **Drawn:** above the title, one tall stack of eight file sheets labelled `events` and "about 20 GB". Below the title, the stack cut into 6 small boxes in a 3 by 2 grid, each labelled "partition". Arrows go from the boxes into two larger boxes, each labelled "executor" with two empty task slots. An points at the executors.
- **Violet / blue:** violet behind "drawn". Blue: the arrow from the stack towards the pieces, passing beside the title.
- **Bubbles:** none.

#### 0-02-cast.js
- **Reader gets:** who the five people are, and what the four chapters cover.
- **Caption:** "the same homestay booking app in hanoi, one question later"
- **On the page:** an, tuan, linh, hoa, bao in one row, `s` about 0.45, in the top half (`gy` about 900), names and roles under the feet.
- **Drawn:** roles under the names, in grey: "analyst", "engineer", "founder", "marketing lead", "sales lead". In the lower half, a contents list on a paper: "1  one big job, many small pieces", "2  when rows have to move", "3  a real cluster", "4  make it fast".
- **Violet / blue:** violet behind the word "an" under the main character's feet (behind the name, not the figure). No blue.
- **Bubbles:**
  - an: "i have to learn spark. come with me."

### Chapter 1: one big job, many small pieces

#### 1-01-opener.js
- **Reader gets:** chapter 1 is about splitting one big job into small pieces.
- **Caption:** `cChapter('chapter 1', 'one big job, many small pieces', 'the bookings are in the warehouse. the app\u2019s view log is not.')`
- **On the page:** an.
- **Drawn:** an stands small next to a very tall stack of eight file sheets, taller than her, labelled `events`, "8 files, about 20 GB".
- **Violet / blue:** violet comes from `cChapter`. No blue.
- **Bubbles:** none.

#### 1-02-out-of-memory.js
- **Reader gets:** pandas loads the whole log into memory at once, and 20 GB of files does not fit in a laptop.
- **Caption:** "linh asks: which city gets many views but few bookings? the answer is in the view log."
- **On the page:** linh, an (mood unsure).
- **Drawn:** a terminal frame with
  ```
  >>> import pandas as pd
  >>> df = pd.read_parquet("events/")
  MemoryError
  ```
  Beside it a laptop-shaped box "16 GB of memory" and a bigger box that sticks out of it: "the log, unpacked".
- **Violet / blue:** violet behind `MemoryError`. No blue.
- **Bubbles:**
  - linh: "is my question too hard?"
  - an: "no. the log is too big to open all at once."

#### 1-03-split-the-work.js
- **Reader gets:** the old idea, mapreduce, splits the work and then combines it; spark keeps the idea but holds data in memory between steps where it can.
- **Caption:** "an old idea helps: split the work, then combine the results"
- **On the page:** tuan, an.
- **Drawn:** two rows. Row 1, "mapreduce (2004)": box "map", cylinder "disk", box "reduce", cylinder "disk", box "next job", joined by arrows. Row 2, "spark": box "step 1", box "step 2", box "step 3", joined by short arrows with the word "memory" above them.
- **Violet / blue:** violet behind the word "memory" (once, on row 2). No blue.
- **Bubbles:**
  - tuan: "mapreduce wrote to disk after every step."
  - an: "and spark keeps data in memory when it can."

#### 1-04-driver-and-executors.js
- **Reader gets:** a spark application has a driver that plans, executors that do the work, and a cluster manager that finds the machines.
- **Caption:** "one spark application, three jobs to fill"
- **On the page:** tuan, an.
- **Drawn:** top centre, box "driver" with the line "plans the work". Left, box "cluster manager" with the line "finds machines". Bottom, two boxes "executor" with the line "does the work", each with two small boxes "task". Arrows: driver to cluster manager ("i need executors"), driver to each executor ("tasks"), and back ("results").
- **Violet / blue:** violet behind "plans the work". Blue: one of the "tasks" arrows.
- **Bubbles:**
  - an: "so the driver never counts the rows itself?"
  - tuan: "right. it tells the executors what to count."

#### 1-05-spark-session.js
- **Reader gets:** every spark program starts with a SparkSession; `local[*]` means run on this machine with one thread per core.
- **Caption:** "every spark program starts by opening a SparkSession"
- **On the page:** an.
- **Drawn:** an editor frame titled `views_by_city.py` with
  ```python
  from pyspark.sql import SparkSession

  spark = (
      SparkSession.builder
      .appName("learn-spark")
      .master("local[*]")
      .getOrCreate()
  )
  ```
  Three notes beside the lines: `.appName`: "the name you will look for later". `.master`: "where to run". `.getOrCreate`: "reuse a session, or start one". Under the frame, a small list: `local` "1 thread", `local[4]` "4 threads", `local[*]` "1 thread per core".
- **Violet / blue:** violet behind `.master("local[*]")`. No blue.
- **Bubbles:**
  - an: "no cluster yet. my laptop is enough to learn on."

#### 1-06-python-and-the-jvm.js
- **Reader gets:** pyspark is python talking to spark's engine, which runs in a separate java process.
- **Caption:** "an writes python, but spark’s engine runs in a java process"
- **On the page:** tuan, an.
- **Drawn:** two large boxes side by side: "python process" with a paper "your script", and "JVM process" with "spark’s engine". Between them a two-way arrow labelled "Py4J". Under it in grey: "small messages: cheap. big python objects: slow."
- **Violet / blue:** violet behind "Py4J". No blue.
- **Bubbles:**
  - an: "so my python sends orders?"
  - tuan: "yes. keep the orders small, and leave big data on spark’s side."

#### 1-07-an-rdd.js
- **Reader gets:** an RDD is a collection cut into partitions; it never changes, so every step makes a new one.
- **Caption:** "an starts with six views. spark cuts them into partitions."
- **On the page:** an.
- **Drawn:** at the top, the code
  ```python
  rdd = spark.sparkContext.parallelize(views, 3)
  ```
  Under it, three boxes "partition 1", "partition 2", "partition 3" with the six sample rows. Around the three, one dashed outline labelled `rdd`. Below, in small text: "RDD = resilient distributed dataset". A padlock doodle with "never changes: each step makes a new one".
- **Violet / blue:** violet behind "partition 2" and its rows. No blue.
- **Bubbles:**
  - an: "six rows today. 480 million tomorrow. same idea."

#### 1-08-lazy-until-asked.js
- **Reader gets:** transformations only write down a plan; an action such as `collect()` makes spark run it.
- **Caption:** "an asks for the cities of the long views. nothing happens until the last line."
- **On the page:** tuan, an.
- **Drawn:** an editor frame with
  ```python
  long = rdd.filter(lambda r: r[1] >= 40)
  cities = long.map(lambda r: r[0])

  cities.collect()
  ```
  Beside lines 1 and 2, a bracket "transformations: only a plan". Beside the last line "an action: run it now". Under the frame, the result: `['Hanoi', 'Da Nang', 'Hanoi']`. In grey: "other actions: count(), first(), take(3)".
- **Violet / blue:** violet behind `cities.collect()`. Blue: an arrow from that line to the result.
- **Bubbles:**
  - tuan: "two lines, and it did no work?"
  - an: "it waits to see the whole plan first."
  - an: "and collect() brings every row to the driver. small results only!"

#### 1-09-one-partition-one-task.js
- **Reader gets:** spark runs one task per partition and one task per core at a time, so partitions decide how much runs in parallel.
- **Caption:** "one partition is one task. one core runs one task at a time."
- **On the page:** tuan, an.
- **Drawn:** left, the three sample partitions, each with an arrow to a box "task 1", "task 2", "task 3". Right, a box "`local[4]`: 4 cores" with four slots: three filled with the tasks, the fourth empty with "idle". Below, in grey: "a rule of thumb: 2 to 4 partitions per core".
- **Violet / blue:** violet behind the empty slot "idle". No blue.
- **Bubbles:**
  - tuan: "one core has nothing to do."
  - an: "three partitions, so only three tasks. i need more pieces."

#### 1-10-more-or-fewer-pieces.js
- **Reader gets:** `repartition` can raise or lower the number of partitions but moves the rows; `coalesce` only lowers it, by merging, without a full move.
- **Caption:** "two ways to change the number of pieces"
- **On the page:** an.
- **Drawn:** two halves. Left, `rdd.repartition(6)`: three boxes above, six boxes below, with many crossing arrows; note "more or fewer. every row may move." Right, `rdd.coalesce(2)`: the three sample partitions above, two boxes below. Partition 1 goes alone into the first box. Partitions 2 and 3 merge into the second box. Note "fewer only. pieces are merged."
- **Violet / blue:** violet behind "every row may move". No blue.
- **Bubbles:**
  - an: "going down? coalesce. moving rows costs time."

#### 1-11-what-an-learned.js
- **Reader gets:** the five ideas of chapter 1 in one place.
- **Caption:** "what an learned"
- **On the page:** an, happy.
- **Drawn:** a paper list with ticks: "1  too big for memory? work on it in pieces", "2  the driver plans, the executors work", "3  a SparkSession starts everything", "4  nothing runs until an action", "5  one partition = one task = one core".
- **Violet / blue:** violet behind line 4. No blue.
- **Bubbles:**
  - an: "next: what if the pieces need each other?"

### Chapter 2: when rows have to move

#### 2-01-opener.js
- **Reader gets:** chapter 2 is about what happens when rows in different pieces must meet.
- **Caption:** `cChapter('chapter 2', 'when rows have to move', 'the log is in pieces. but hanoi is in more than one of them.')`
- **On the page:** an.
- **Drawn:** three partition boxes in a row. The word "Hanoi" sits in the first and in the third box, with a dotted line that joins them over the middle box. An looks up at it, pose think.
- **Violet / blue:** violet comes from `cChapter`. No blue.
- **Bubbles:** none.

#### 2-02-narrow.js
- **Reader gets:** a narrow step, such as filter or map, needs only its own partition, so nothing moves.
- **Caption:** "keep only the long views. each piece can do that alone."
- **On the page:** an.
- **Drawn:** the code `rdd.filter(lambda r: r[1] >= 40)`. Under it the three sample partitions, and under each its result: "Hanoi, 40", "Da Nang, 50", "Hanoi, 60". Straight arrows down, none crossing. Label: "narrow: no rows move between pieces". In grey: "also narrow: map, coalesce".
- **Violet / blue:** violet behind "no rows move". No blue.
- **Bubbles:**
  - an: "nobody has to wait for anybody."

#### 2-03-the-shuffle.js
- **Reader gets:** a wide step needs rows with the same key together, so spark sends rows between partitions; that is a shuffle, and it is expensive.
- **Caption:** "now group the views by city. the same city must land in the same piece."
- **On the page:** tuan, an.
- **Drawn:** the three sample partitions on top. Below, three new partitions: "Hanoi 40, 20, 60", "Da Nang 30, 50", "Hoi An 10". Crossing arrows between them, with a band across labelled "shuffle". Two small doodles on the band: "disk" and "network".
- **Violet / blue:** violet behind "shuffle". Blue: the arrow from "Hanoi, 60" in partition 3 to the Hanoi box.
- **Bubbles:**
  - tuan: "that writes to disk and uses the network."
  - an: "so this is the slow part. noted."

#### 2-04-add-up-first.js
- **Reader gets:** `reduceByKey` adds up inside each partition before the shuffle, so fewer records travel than with `groupByKey`.
- **Caption:** "count the views by city. how many records have to travel?"
- **On the page:** an.
- **Drawn:** two columns, each starting from the three sample partitions. Left, `groupByKey()`: every row travels as (city, 1): "Hanoi 1, Hanoi 1", "Da Nang 1, Da Nang 1", "Hanoi 1, Hoi An 1"; total "6 records move". Right, `reduceByKey(lambda a, b: a + b)`: "Hanoi 2", "Da Nang 2", "Hanoi 1, Hoi An 1"; total "4 records move". Both end in the same result: "Hanoi 3, Da Nang 2, Hoi An 1".
- **Violet / blue:** violet behind "4 records move". No blue.
- **Bubbles:**
  - an: "same answer, less traffic. on 480 million rows, that matters."

#### 2-05-two-stages.js
- **Reader gets:** an action starts a job, each shuffle cuts the job into stages, and each stage has one task per partition; the debug string shows the cut.
- **Caption:** "one action starts one job. the shuffle cuts it into two stages."
- **On the page:** tuan, an.
- **Drawn:** a terminal frame with `print(counts.toDebugString().decode())` and this output (trimmed):
  ```
  (3) PythonRDD
   |  MapPartitionsRDD
   |  ShuffledRDD
   +-(3) PairwiseRDD
      |  PythonRDD
      |  ParallelCollectionRDD
  ```
  A bracket beside the last three lines: "stage 1: 3 tasks". A bracket beside the first three: "stage 2: 3 tasks". An upward arrow: "read it from the bottom up". Grey note: "counts = long views per city, with reduceByKey".
- **Violet / blue:** violet behind `+-`. No blue.
- **Bubbles:**
  - tuan: "what is the little step in the middle?"
  - an: "the shuffle. stage 2 waits until stage 1 is done."

#### 2-06-lineage.js
- **Reader gets:** spark remembers how each partition was made, so if one is lost it rebuilds only that one from the source.
- **Caption:** "a machine dies and takes partition 2 with it. nobody made a copy."
- **On the page:** tuan (unsure), an.
- **Drawn:** three rows of boxes, left to right: "source", "filter", "result". Row 1 ends in "Hanoi, 40". Row 2: source "Da Nang 30, 50", filter ">= 40", and the result box crossed out and drawn again beside it with "Da Nang, 50". Row 3 ends in "Hanoi, 60". Only row 2 has a second set of arrows. Label: "lineage: the recipe for every piece".
- **Violet / blue:** violet behind the rebuilt "Da Nang, 50". Blue: the replay arrow along row 2.
- **Bubbles:**
  - tuan: "so we lost data?"
  - an: "no. spark follows the recipe again, for that piece only."

#### 2-07-a-dataframe.js
- **Reader gets:** a DataFrame is a table with named, typed columns; writing the schema yourself avoids guesses.
- **Caption:** "RDDs hold anything. most of the time, an wants a table with columns."
- **On the page:** an.
- **Drawn:** an editor frame with
  ```python
  schema = """id INT, user_id INT,
            listing_id INT, created_at STRING"""
  df = spark.createDataFrame(rows, schema)
  df.show()
  ```
  and under it the output table: header `id | user_id | listing_id | created_at` and the rows `43 | 12 | 8 | 2020-01-04`, `44 | 5 | 2 | 2020-01-04`, `45 | 7 | 2 | 2020-01-05`. A note at the header: "names and types". In grey at the bottom: "underneath, spark still runs RDDs".
- **Violet / blue:** violet behind the table's header row. No blue.
- **Bubbles:**
  - an: "these look like our bookings. finally, columns!"

#### 2-08-filter-select-withcolumn.js
- **Reader gets:** filter keeps rows, select keeps columns, withColumn adds one, and each returns a new DataFrame.
- **Caption:** "three small steps, chained into one"
- **On the page:** an.
- **Drawn:** an editor frame with
  ```python
  (df
    .filter(col("listing_id") == 2)
    .select("id", "user_id")
    .withColumn("source", lit("app"))
    .show())
  ```
  Notes beside the lines: "keep rows", "keep columns", "add a column". Below, the result table: header `id | user_id | source`, rows `44 | 5 | app` and `45 | 7 | app`.
- **Violet / blue:** violet behind the result's `source` column. No blue.
- **Bubbles:**
  - an: "still lazy. only show() makes it run."

#### 2-09-group-by-city.js
- **Reader gets:** `groupBy` with `agg` summarises by key, and the same question in SQL gives the same answer.
- **Caption:** "views by city, twice: once in python, once in SQL"
- **On the page:** linh, an.
- **Drawn:** two papers side by side. Left:
  ```python
  events.groupBy("city").agg(
      count("*").alias("views"),
      sum("seconds").alias("seconds"))
  ```
  Right:
  ```sql
  SELECT city,
         count(*) AS views,
         sum(seconds) AS seconds
  FROM events
  GROUP BY city
  ```
  Arrows from both to one table: header `city | views | seconds`, rows `Hanoi | 3 | 120`, `Da Nang | 2 | 80`, `Hoi An | 1 | 10`.
- **Violet / blue:** violet behind the `Hanoi | 3 | 120` row. No blue.
- **Bubbles:**
  - linh: "which one is faster?"
  - an: "neither. spark turns both into the same plan."

#### 2-10-read-the-plan.js
- **Reader gets:** `explain()` prints the plan, and `Exchange` is where the shuffle happens.
- **Caption:** "before an runs it on the big log, she reads the plan"
- **On the page:** tuan, an.
- **Drawn:** a terminal frame titled `events.groupBy("city").count().explain()` with (trimmed):
  ```
  HashAggregate(keys=[city], functions=[count(1)])
  +- Exchange hashpartitioning(city, 200)
     +- HashAggregate(keys=[city], functions=[partial_count(1)])
        +- FileScan parquet [city]
  ```
  Notes, from the bottom up: "1 read the file", "2 count inside each piece", "3 shuffle", "4 add up the counts".
- **Violet / blue:** violet behind the `Exchange` line. No blue.
- **Bubbles:**
  - tuan: "it counts twice?"
  - an: "small counts first, then the total. like reduceByKey."

#### 2-11-what-an-learned.js
- **Reader gets:** the five ideas of chapter 2 in one place.
- **Caption:** "what an learned"
- **On the page:** an, happy.
- **Drawn:** a paper list with ticks: "1  narrow steps stay in their piece", "2  wide steps shuffle rows, and that costs", "3  add up before you move", "4  a lost piece is rebuilt from its recipe", "5  look for Exchange in the plan".
- **Violet / blue:** violet behind line 5. No blue.
- **Bubbles:**
  - an: "it works on six rows. now for the real log."

### Chapter 3: a real cluster

#### 3-01-opener.js
- **Reader gets:** chapter 3 is about sending the work to a cluster of machines.
- **Caption:** `cChapter('chapter 3', 'a real cluster', 'the code works on six rows. now an sends it to workers.')`
- **On the page:** an.
- **Drawn:** an holds a paper `views_by_city.py` out to three machine boxes in a row: one "master" and two "worker".
- **Violet / blue:** violet comes from `cChapter`. No blue.
- **Bubbles:** none.

#### 3-02-where-is-the-driver.js
- **Reader gets:** local mode is one machine; in client mode the driver stays where you submit; in cluster mode it moves onto a worker.
- **Caption:** "three ways to run. the question is: where does the driver live?"
- **On the page:** tuan, an.
- **Drawn:** three panels. "local": one box "my machine" with "driver" and "threads" in it. "client": box "where i submit" with "driver", and arrows to two boxes "worker" with "executor". "cluster": box "where i submit", empty, with a dotted line; two boxes "worker", the first with "driver" and "executor", the second with "executor". Under client: "keep it running until the job ends". Under cluster: "submit and walk away".
- **Violet / blue:** violet behind the "driver" in the client panel. No blue.
- **Bubbles:**
  - tuan: "which one do we use?"
  - an: "client. spark’s standalone cluster can’t run python in cluster mode."

#### 3-03-five-containers.js
- **Reader gets:** the practice cluster is five docker containers: one for local runs, a master, two workers and a history server.
- **Caption:** "an builds a practice cluster: five containers on one laptop"
- **On the page:** an.
- **Drawn:** a terminal line `$ docker compose up -d`. Under it one big box "docker" with five boxes: `spark-local` "local runs", `spark-master` ":8080  :7077", `spark-worker-1` "4 cores, 4 GB", `spark-worker-2` "4 cores, 4 GB", `spark-history` ":18080". Lines from the master to both workers. Below the big box, a folder `data/events` "0000.parquet to 0007.parquet, about 20 GB" with a line to the workers.
- **Violet / blue:** violet behind the two "4 cores, 4 GB" lines as one swipe (put the workers side by side). No blue.
- **Bubbles:**
  - an: "it’s still my laptop. but it behaves like a real cluster."

#### 3-04-spark-submit.js
- **Reader gets:** `spark-submit` sends a script to the cluster, and the history server keeps a record of the finished job under its app name.
- **Caption:** "the first job is a tiny test: add up the numbers from 1 to 100"
- **On the page:** tuan, an.
- **Drawn:** a terminal frame with
  ```
  $ docker exec -it spark-master \
      /opt/spark/bin/spark-submit \
      /opt/spark/work-dir/exercises/stage1/spark_submit.py
  Sum of 1..100 = 5050
  ```
  Below it a browser frame titled `localhost:18080`, heading "history server", with one row: `learn-spark-submit` "completed". A note beside the terminal: "the script's master:" and under it `spark://spark-master:7077`.
- **Violet / blue:** violet behind `Sum of 1..100 = 5050`. Blue: an arrow from the terminal to the history server's row.
- **Bubbles:**
  - tuan: "the job is over. where did it go?"
  - an: "its log stays here, under the app name."

#### 3-05-size-the-executors.js
- **Reader gets:** you choose the size of the executors; two executors with two cores each can run four tasks at once.
- **Caption:** "an decides how much of the cluster her job may take"
- **On the page:** tuan, an.
- **Drawn:** left, a paper with
  ```
  spark.cores.max        4
  spark.executor.cores   2
  spark.executor.memory  2g
  ```
  Right, two boxes "worker", each holding one "executor, 2g" with two filled slots "task" and, outside the executor, two empty cores marked "free". Under them: "2 executors x 2 cores = 4 tasks at once".
- **Violet / blue:** violet behind "4 tasks at once". No blue.
- **Bubbles:**
  - tuan: "why not take everything?"
  - an: "other jobs live here too. cores.max is my limit."

#### 3-06-inside-the-memory.js
- **Reader gets:** an executor's memory has three parts, and the part for spark's work is shared between running tasks and cached data.
- **Caption:** "a 4g executor does not give your tasks 4 GB"
- **On the page:** an.
- **Drawn:** one tall box "4096 MB" cut into three layers, heights roughly to scale: "reserved, 300 MB" (thin), "user memory, about 1518 MB", "spark’s work, about 2278 MB". The last layer is split by a dashed line into "execution: sorts, joins, shuffles" and "storage: cached data", about 1139 MB each, with a two-way arrow across the dashed line: "each can borrow free space". Beside it, the sum: "(4096 - 300) x 0.6 = about 2278".
- **Violet / blue:** violet behind "about 2278 MB". Blue: the two-way arrow.
- **Bubbles:**
  - an: "if space runs short, execution can push cached data out."

#### 3-07-fifo-or-fair.js
- **Reader gets:** inside one application, FIFO serves jobs in order while FAIR shares the task slots between pools, so a short job need not wait for a long one.
- **Caption:** "hoa wants a quick count while an’s long job is running in the same app"
- **On the page:** hoa, an.
- **Drawn:** two rows of four slots over time. Row 1 "FIFO": all slots full of "an" for a long stretch, then "hoa" at the end. Row 2 "FAIR, two pools": from the start two slots "an" and two slots "hoa", then all "an". Under row 2: `spark.scheduler.mode  FAIR` and `sc.setLocalProperty("spark.scheduler.pool", "quick")`. In grey: "two jobs at once needs two threads".
- **Violet / blue:** violet behind the "hoa" slots in row 2. No blue.
- **Bubbles:**
  - hoa: "do i have to wait for yours to finish?"
  - an: "not any more. your count has its own pool."

#### 3-08-grow-and-shrink.js
- **Reader gets:** with dynamic allocation, spark adds executors while tasks wait and gives idle ones back.
- **Caption:** "most of the day, an’s executors sit idle. so let spark add and remove them."
- **On the page:** tuan, an.
- **Drawn:** left, a paper with
  ```
  spark.dynamicAllocation.enabled              true
  spark.dynamicAllocation.minExecutors         1
  spark.dynamicAllocation.maxExecutors         4
  spark.dynamicAllocation.executorIdleTimeout  30s
  spark.executor.cores                         2
  ```
  (use the full width and put the chart below it). Grey note under the paper: "the `spark.cores.max` limit is off". Below, a step chart over time, "executors" from 1 to 4: starts at 1, "tasks are waiting": up to 4, "idle for 30s": back down to 1. Dashed lines at 1 "min" and 4 "max".
- **Violet / blue:** violet behind the flat top at 4. No blue.
- **Bubbles:**
  - tuan: "so we don’t hold machines we don’t use."
  - an: "one while it’s quiet, four when tasks pile up."

#### 3-09-read-less.js
- **Reader gets:** spark's optimizer, catalyst, reads only the columns you use and gives your filter to the file reader, so it can skip chunks that cannot match.
- **Caption:** "an writes the query. spark’s optimizer, catalyst, finds a way to read less."
- **On the page:** an.
- **Drawn:** an editor frame with
  ```python
  longer = (events
      .filter(events.seconds > 40)
      .select("city", "seconds"))
  longer.explain("formatted")
  ```
  Below, two lines of the plan:
  ```
  PushedFilters: [IsNotNull(seconds), GreaterThan(seconds,40)]
  ReadSchema: struct<city:string,seconds:int>
  ```
  Beside them a drawn file grid with four columns `city`, `seconds`, `device`, `event_type`: the first two inked, the last two grey and crossed out. Notes: "the filter goes to the reader", "only 2 columns are read".
- **Violet / blue:** violet behind the `ReadSchema` line. No blue.
- **Bubbles:**
  - an: "the cheapest data is the data you never read."

#### 3-10-cache.js
- **Reader gets:** without a cache spark redoes the work for every action; `cache()` keeps the result after the first action.
- **Caption:** "an counts the hoi an views twice. without a cache, spark reads the log twice."
- **On the page:** tuan, an.
- **Drawn:** an editor frame with
  ```python
  hoi_an = events.filter(events.city == "Hoi An")
  hoi_an.cache()       # nothing is stored yet
  hoi_an.count()       # reads the log, keeps the rows
  hoi_an.count()       # uses the kept rows
  hoi_an.unpersist()   # gives the memory back
  ```
  Under it, two small drawings: "first count": files, arrow, memory box. "next count": only the memory box, with the files in grey.
- **Violet / blue:** violet behind the second `hoi_an.count()` line. No blue.
- **Bubbles:**
  - tuan: "why not cache everything?"
  - an: "memory is small. i cache only what i use more than once."

#### 3-11-what-an-learned.js
- **Reader gets:** the five ideas of chapter 3 in one place.
- **Caption:** "what an learned"
- **On the page:** an, happy.
- **Drawn:** a paper list with ticks: "1  spark-submit sends a script to the cluster", "2  executors x cores = tasks at once", "3  only part of the memory is for work", "4  let spark read less", "5  cache what you use twice".
- **Violet / blue:** violet behind line 2. No blue.
- **Bubbles:**
  - an: "it runs on the big log. now, can it run faster?"

### Chapter 4: make it fast

#### 4-01-opener.js
- **Reader gets:** chapter 4 is about making the job faster by changing one thing at a time.
- **Caption:** `cChapter('chapter 4', 'make it fast', 'the job runs on the cluster. an changes one thing at a time, and looks.')`
- **On the page:** an.
- **Drawn:** an stands in front of a panel with four dials: "partitions", "cores", "memory", "joins". She points at the first.
- **Violet / blue:** violet comes from `cChapter`. No blue.
- **Bubbles:** none.

#### 4-02-one-text-column.js
- **Reader gets:** aggregating a text column makes spark sort the rows first; with only numbers to add up it can use a faster hash table.
- **Caption:** "one text column makes the whole aggregation slower"
- **On the page:** tuan, an.
- **Drawn:** two columns. Left "before":
  ```python
  .agg(sum("seconds"),
       min("device"))
  ```
  then a stack of plan boxes, top to bottom: `SortAggregate`, `Sort`, `Exchange`, `SortAggregate`, `Sort`, `FileScan`. Right "after":
  ```python
  .agg(sum("seconds"))
  ```
  then `HashAggregate`, `Exchange`, `HashAggregate`, `FileScan`. Under the left stack: "sort, then add up". Under the right: "a table of running totals". Above both: `events.groupBy("city")`.
- **Violet / blue:** violet behind the lower `Sort` box on the left (the first one that runs). Blue: a circle round `min("device")`.
- **Bubbles:**
  - tuan: "did anyone need the device?"
  - an: "no. so out it goes, and both sorts go too."

#### 4-03-size-of-the-pieces.js
- **Reader gets:** bigger input partitions mean fewer, heavier tasks; smaller ones mean more, lighter tasks.
- **Caption:** "how big should one piece of the log be?"
- **On the page:** tuan, an.
- **Drawn:** the 20 GB log as two long bars. Bar 1 cut into many thin slices: "128 MB each (the default)", "about 160 tasks". Bar 2 cut into half as many, wider slices: "256 MB each", "about 80 tasks". Under them the setting, on two lines: `spark.sql.files.maxPartitionBytes` and `= 256 * 1024 * 1024`. In grey: "too small: time lost on starting tasks. too big: tasks run short of memory."
- **Violet / blue:** violet behind "about 80 tasks". No blue.
- **Bubbles:**
  - tuan: "so bigger is better?"
  - an: "fewer tasks, but each one is heavier. i test and compare."

#### 4-04-more-cores.js
- **Reader gets:** more cores in one executor run more tasks at once, but the tasks share the same memory, so each gets less and may spill to disk.
- **Caption:** "an gives each executor four cores instead of two. the memory stays at 2g."
- **On the page:** tuan, an (unsure).
- **Drawn:** two boxes "one executor, 2g", side by side. Left, `spark.executor.cores = 2`: the memory area cut in two, "about 524 MB" each. Right, `spark.executor.cores = 4`: cut in four, "about 262 MB" each, and from one of them an arrow down to a cylinder "disk" with the word "spill".
- **Violet / blue:** violet behind one "about 262 MB". Blue: the spill arrow.
- **Bubbles:**
  - an: "twice the tasks, half the room for each."
  - tuan: "and what doesn’t fit goes to disk. that’s slow."

#### 4-05-more-memory.js
- **Reader gets:** more executor memory gives each task more room, so it spills less; the number of tasks in the job does not change.
- **Caption:** "so she goes back to two cores, and gives them more memory"
- **On the page:** an.
- **Drawn:** two boxes "one executor, 2 cores". Left, `spark.executor.memory = 2g`: two task areas of "about 524 MB", with a small "spill" arrow to a cylinder "disk". Right, `spark.executor.memory = 4g`: two areas, drawn about twice as tall, "about 1139 MB", and the cylinder "disk" in grey with "less spill". Below: "same pieces, same number of tasks, more room".
- **Violet / blue:** violet behind one "about 1139 MB". No blue.
- **Bubbles:**
  - an: "in the history server i look at spill, before and after."

#### 4-06-spark-fixes-its-plan.js
- **Reader gets:** with adaptive query execution, spark looks at the real sizes after a shuffle and merges tiny partitions.
- **Caption:** "after a shuffle, spark makes 200 partitions. an has three cities."
- **On the page:** tuan, an.
- **Drawn:** top, a row of about 25 tiny boxes ending in `...`, labelled "200 partitions, most of them empty". An arrow down, labelled "AQE: look at the real sizes, then merge", to one normal box holding "Hanoi, Da Nang, Hoi An". Beside it, plan lines, top to bottom (trimmed):
  ```
  HashAggregate
  +- AQEShuffleRead coalesced
     +- Exchange hashpartitioning(city, 200)
  ```
  In grey: "on by default since spark 3.2".
- **Violet / blue:** violet behind `AQEShuffleRead coalesced`. Blue: the arrow down.
- **Bubbles:**
  - tuan: "who told it to merge them?"
  - an: "nobody. it changes the plan while the job runs."

#### 4-07-sort-merge-join.js
- **Reader gets:** to join two big tables, spark shuffles both by the key, sorts both, and then walks down them together.
- **Caption:** "bao wants the amount paid for each booking. two big tables must meet."
- **On the page:** bao, an.
- **Drawn:** three small steps in a row: "1 shuffle both by booking", "2 sort both", "3 walk down together". Below, step 3 large: two sorted lists. `bookings`: `43`, `44`, `45`. `payments`: `43 | 60`, `44 | 35`. Lines join 43 to 43 and 44 to 44. 45 has no partner and is grey: "not paid yet". Result on the right: `43 | 60`, `44 | 35`. Label: `SortMergeJoin`.
- **Violet / blue:** violet behind `SortMergeJoin`. No blue.
- **Bubbles:**
  - bao: "can you match 100 million rows?"
  - an: "yes. sorted lists need only one pass."

#### 4-08-hash-join.js
- **Reader gets:** a shuffled hash join skips the sorting: it builds a hash table from the smaller side, but that table must fit in memory.
- **Caption:** "what if we skip the sorting?"
- **On the page:** tuan, an.
- **Drawn:** left, a small table "hash table, in memory", built from `payments`: `43 → 60`, `44 → 35`. Right, `bookings` rows `43`, `44`, `45` with arrows into the table: "found", "found", "no match". Above both, "shuffle both first". Below, the settings:
  ```
  spark.sql.join.preferSortMergeJoin = false
  spark.sql.adaptive.maxShuffledHashJoinLocalMapThreshold
      = 256 * 1024 * 1024
  ```
  Label: `ShuffledHashJoin`.
- **Violet / blue:** violet behind "in memory". No blue.
- **Bubbles:**
  - an: "no sorting, only lookups."
  - tuan: "and if that table doesn’t fit?"
  - an: "the job can fail. so i check the sizes first."

#### 4-09-broadcast-join.js
- **Reader gets:** when one table is small, spark copies it to every executor, so the big table does not have to be shuffled.
- **Caption:** "to get the city of each booking, an needs listings. it is tiny."
- **On the page:** tuan, an.
- **Drawn:** top centre, a small table `listings` "5,000 rows, less than 1 MB". Two arrows labelled "a full copy" to two boxes "executor". Each executor holds a small "listings" copy and its own big piece "bookings, part 1" and "bookings, part 2". No arrow between the executors, and the note "bookings stay where they are". Under it: `spark.sql.autoBroadcastJoinThreshold` "default: 10 MB". Label: `BroadcastHashJoin`.
- **Violet / blue:** violet behind "bookings stay where they are". Blue: one "a full copy" arrow.
- **Bubbles:**
  - tuan: "no shuffle at all?"
  - an: "none for this join. move the small table, not the big one."

#### 4-10-buckets.js
- **Reader gets:** if both tables are saved in the same number of buckets by the join key, later joins need no shuffle.
- **Caption:** "bao asks for that join every morning. so an puts the rows into buckets once, when she saves."
- **On the page:** bao, an.
- **Drawn:** a paper with
  ```python
  bookings.write \
      .bucketBy(5, "id") \
      .sortBy("id") \
      .format("parquet") \
      .saveAsTable("bookings_bucketed")
  ```
  Beside it in grey: "same for payments, by booking_id". Below, two rows of five boxes numbered 0 to 4: `bookings_bucketed` and `payments_bucketed`, with straight lines from each bucket to the one below it. Bucket 1 holds `44, 45` above and `44` below. Bucket 2 holds `43` above and `43` below. The others show `...`. Note: "no Exchange in the join’s plan".
- **Violet / blue:** violet behind "no Exchange". No blue.
- **Bubbles:**
  - bao: "why didn’t we always do that?"
  - an: "saving is slower. it pays off when you join often."

#### 4-11-what-an-learned.js
- **Reader gets:** the five ideas of chapter 4 in one place.
- **Caption:** "what an learned"
- **On the page:** an, happy.
- **Drawn:** a paper list with ticks: "1  change one thing, then look", "2  more cores means less room per task", "3  spill means a task needs more room", "4  one small table? broadcast it", "5  the same big join every day? bucket it".
- **Violet / blue:** violet behind line 1. No blue.
- **Bubbles:**
  - an: "now i can answer linh."

### Epilogue

#### 5-01-linh-gets-her-answer.js
- **Reader gets:** the finished job answers the question: hoi an gets many views for each booking, and spark is only worth it when the data is too big for simpler tools.
- **Caption:** "epilogue: last month’s views, counted on the cluster, in one small table"
- **On the page:** linh, tuan, an, `s` about 0.5.
- **Drawn:** a browser frame titled "views and bookings, last month" with a table: header `city | views | bookings | views per booking`; rows `Hanoi | 18.0M | 180,000 | 100`, `Da Nang | 9.0M | 90,000 | 100`, `Hoi An | 12.0M | 40,000 | 300`. In grey under it: "310,000 bookings in all".
- **Violet / blue:** violet behind the `Hoi An` row. No blue.
- **Bubbles:**
  - linh: "hoi an: many look, few book. let’s find out why."
  - tuan: "should we use spark for everything now?"
  - an: "no. if it fits on one machine, keep it simple."

#### 5-02-the-end.js
- **Reader gets:** the story is over, and the reader can do every step in the spark course by asking mark for access.
- **Caption:** "the end" at size 130 near the top. Then, lower down: "now do it yourself, on your own practice cluster".
- **On the page:** linh, tuan, an, hoa, bao in one row, `s` about 0.5, waving, with names under their feet.
- **Drawn:** a paper sign with two lines: "learn spark" and "ask mark for access to the spark course". Grey line at the bottom, size 38, two lines at most: "you need python, a terminal and docker. everything runs on your own machine."
- **Violet / blue:** violet behind "ask mark for access". No blue. **Do not print any web address on this page.**
- **Bubbles:** none.

## Check before you report

Open every PNG you render with the Read tool and fix:
text cut off at an edge, text spilling out of a bubble or a frame, bubbles overlapping faces or each other,
a tail pointing at the wrong person, labels on the wrong person, wrong or inconsistent data.
Compare every number and every line of code with this brief. Re-render until clean (usually two passes).

## Build the PDF

The assembling agent runs this once all 48 pages are checked, not the page artists:

```sh
cd learn-data   # the repo root
~/.nvm/versions/node/v22.23.2/bin/node tools/pdf.mjs comics/spark/images pdfs/spark-comic.pdf
```

It binds every PNG in `comics/spark/images/` in file-name order. After adding or removing a page, also update the `<img>` list in `comics/spark/index.html`.
