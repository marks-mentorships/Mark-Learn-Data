# Batch vs streaming

Card text: Batch works through a pile on a schedule, and a stream handles each event as it comes. Ask who acts on the number, and how fast.

Course: `streaming`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

linh (founder) wants the dashboard live. an (analyst) asks what linh will do differently at 10:05. Before linh
can answer, the comic follows one real day, 4 January 2020 with its five events, through three ways to bring
events from the app to the dashboard. Then it shows what the fastest way asks in return. On 1-09 linh answers
the question of 1-01, and 1-10 decides.

One picture comes back: water on its way from the app to the dashboard. A bucket once a night is batch, a cup
every five minutes is micro-batch, a tap that stays open is a stream. The three drawings are in `kit.js`
(`bvBucket`, `bvCup`, `bvTap`), next to `bvDrop`, `bvClock`, `bvTick` and `bvCross`.

The page says that a tap is "open", never that it "runs": a "run" is one start of a job.

| Page | Main shape | People | The question it leaves open |
| --- | --- | --- | --- |
| 0-01 | bucket and tap, side by side | tuan, no name | how long can an event wait? |
| 1-01 | a dashboard and the app | linh, an | why is 43 missing? |
| 1-02 | one big bucket with a table in it | tuan | can it be faster? |
| 1-03 | a grid of 288 cups | nobody | can it be faster still? |
| 1-04 | a tap, five drops, top to bottom | an | why not always? |
| 1-05 | two panels, day and night | tuan, twice | what else can go wrong? |
| 1-06 | one card and three boxes | tuan | what does the reader of the number see? |
| 1-07 | three screens, down the stairs | linh, an | can we have fast and corrected? |
| 1-08 | two flow drawings | tuan | do we need any of this? |
| 1-09 | a line from left to right, cards under it | linh, an | how do i decide? |
| 1-10 | three boxes with "take this when" | an | |
| 1-11 | a short list | an | |

## Data

`booking_events.csv` (1,428 rows) and `bookings.csv`, checked with DuckDB on 2026-12-25.

One rule for all counts: a run takes the events before its start. An event at 10:30 waits for the run at 10:35.
The period is 2019-11-05 06:00 to 2020-07-01 06:00: 239 days of 24 hours. 230 calendar days have events.

| Fact | Value |
| --- | --- |
| Once a day at 6:00 | 239 runs, average wait 14.4 hours (printed: 14 hours) |
| Every five minutes | 239 * 288 = 68,832 runs, 1,409 find something, average wait 3.06 minutes (printed: 3 minutes) |
| Bookings before 2020-01-04 06:00 | 42 |
| Bookings before 2020-01-04 10:05 | 43 |
| Bookings 40, 41, 42 | 2019-12-31 07:29, 08:06, 16:24 |
| Booking 43 | 2020-01-04 09:12, listing 8, 3,000,000 VND |

The five events from 2020-01-04 06:00 to 2020-01-05 06:00. They are also all events of the calendar day.

| Time | Booking | Event | Waits until 6:00 | Five-minute run |
| --- | --- | --- | --- | --- |
| 09:12 | 43 | booked | 20 h 48 min | 9:15 |
| 10:30 | 44 | booked | 19 h 30 min | 10:35 |
| 11:30 | 44 | confirmed | 18 h 30 min | 11:35 |
| 14:12 | 43 | confirmed | 15 h 48 min | 14:15 |
| 20:38 | 10 | checked_in | 9 h 22 min | 20:40 |

The SQL, run in a copy of `learn_data_modeling`:

```sql
CREATE VIEW e AS SELECT * FROM 'data/booking_events.csv';

-- once a day at 6:00: 14.4 hours, 227 of the 239 runs find something
WITH x AS (
    SELECT happened_at,
        CASE WHEN happened_at::TIME < TIME '06:00' THEN happened_at::DATE + TIME '06:00'
             ELSE happened_at::DATE + 1 + TIME '06:00' END AS run
    FROM e
)
SELECT avg(epoch(run) - epoch(happened_at)) / 3600 AS hours, count(DISTINCT run) AS runs_with_events,
    date_diff('day', min(run), max(run)) + 1 AS runs
FROM x;

-- every five minutes: 3.06 minutes, 1,409 runs find something
WITH x AS (
    SELECT happened_at,
        make_timestamp(((floor(epoch(happened_at) / 300) + 1) * 300 * 1000000)::BIGINT) AS run
    FROM e
)
SELECT avg(epoch(run) - epoch(happened_at)) / 60 AS minutes, count(DISTINCT run) AS runs_with_events FROM x;

-- the five events
SELECT * FROM e WHERE happened_at >= '2020-01-04 06:00' AND happened_at < '2020-01-05 06:00' ORDER BY happened_at;

-- 42 at 6:00, 43 at 10:05
SELECT count(*) FILTER (created_at < '2020-01-04 06:00'), count(*) FILTER (created_at < '2020-01-04 10:05')
FROM 'data/bookings.csv';
```

Made up, and the page says "what if": the failures on 1-05, the late arrival at 22:38 on 1-06 and 1-07, the stolen
card and the cancelled stay on 1-09. No check-in in the data happened between 21:00 and 22:00 that day, so the 0 in
that box is right.

## Sources

- [Big data architectures](https://learn.microsoft.com/en-us/azure/architecture/databases/guide/big-data-architectures),
  read: lambda has a batch layer and a speed layer. The fast path trades accuracy for speed, the slow one is more
  accurate. The processing logic is in two places. Kappa sends everything through one stream and plays the stored
  events again to compute anew.
- [The data stack playbook](https://github.com/marks-mentorships/Mentorships), `data-stack/2-ingestion/README.md`, section "Batch, CDC or streaming", read: batch on a
  schedule, streaming "within seconds", "start with batch".
- [Spark, Structured Streaming](https://spark.apache.org/docs/latest/streaming/index.html), read: by default it runs a
  stream as a series of small batch jobs. It saves its place, so it can start again after a failure (page "Getting
  Started"). A late event updates the older count of its own time (page "APIs on DataFrames and Datasets").
- [Flink, time](https://nightlies.apache.org/flink/flink-docs-stable/docs/concepts/time/), read: event time is when the
  event occurred on its device, processing time is the clock of the machine that works on it.
- [Site Reliability Engineering, chapter 25](https://sre.google/sre-book/data-processing-pipelines/), read: periodic and
  continuous pipelines. Periodic pipelines can break too, so 1-05 does not say that batch is safe.

## Boundary

- "BI extract vs live query" is about the copy inside the dashboard tool. This comic is about how events get to the
  warehouse or the page.
- "Full load, incremental, CDC" is about what is fetched, not how often.
- The streaming course comic explains windows, watermarks, brokers and the yes or no table (4-08). Here 1-06 draws one box
  per hour and leaves those names out.

## Pages

### 0-01-cover

- Reader gets: batch carries a pile of events over on a schedule, like a bucket once a night. A stream passes on
  each event as it comes, like a tap that is always open.
- Caption: batch vs streaming
- Page: Title, one line: "how long can an event wait?" tuan carries a bucket at 6:00, "once a night". A tap drips
  into a second bucket, "always open".
- Source: none, a picture of the two ideas.

### 1-01-i-want-it-live

- Reader gets: at 10:05 the dashboard still shows the morning: 42 bookings, not 43. Before you make it live, ask
  what somebody will do differently with the new number (data freshness).
- Caption: linh wants a live dashboard. an asks one question first.
- Page: The dashboard says 42, updated at 6:00. The app where guests book homes already has booking 43 (9:12). It is 10:05 on 4 january. linh: "this
  page is four hours old. i want it live!" an: "at 10:05, what will you do with 43 that you cannot do with 42?"
- Source: the table "Data": bookings 40 to 43, and the counts 42 and 43.

### 1-02-batch

- Reader gets: a batch job runs on a schedule and works through everything that came since the last run. Once a day
  at 6:00, an event waits 14 hours on average.
- Caption: a job runs on a schedule: every day at 6:00. it takes all new events since the last run.
- Page: The bucket "one batch" with the five events and how long each waits. Under it the average of all 1,428
  events. The clock says 6:00, 5 january. tuan: "the clock starts it. i sleep." Grey: what an event is, what a job
  is, and that each start is one run.
- Source: the first and the third query. The playbook for "batch on a schedule".

### 1-03-every-five-minutes

- Reader gets: micro-batch is the same job on a much shorter schedule. Every five minutes, an event waits 3 minutes
  on average, and only 1,409 of 68,832 runs find something.
- Caption: can the bucket be smaller? a cup every five minutes: micro-batch.
- Page: 24 columns (hours) and 12 rows (every five minutes) of cups for 4 January. Five are full. A blue circle
  marks booking 43 at 9:15. Under the line: 68,832 runs, 1,409 find something, 3 minutes.
- Source: the second query, and 239 * 288. The five full cups are the last column of the event table.

### 1-04-stream

- Reader gets: a stream has no schedule. A program that never stops takes each event when it comes, and the number
  is new within seconds.
- Caption: or no runs at all. a tap that stays open: a stream handles each event as it comes.
- Page: The app, a tap and the five events as drops (time, booking, event), the oldest at the bottom. The dashboard shows booking 43
  within seconds. A box: the program never stops. an: "no event waits for 6:00, or for the next cup." Grey: some
  stream tools use very small batches inside.
- Source: the event table. The playbook for "within seconds", Spark for the small batches.

### 1-05-never-stops

- Reader gets: a batch that fails at 6:00 can usually run again at 7:00. A stream that fails at 3:00 is needed at
  3:00, so somebody has to be on call day and night.
- Caption: open day and night sounds good. but what if something breaks?
- Page: Two panels. Batch: it breaks at 6:00, run it again at 7:00, tuan: "one hour late." Stream: 3:00 at night, no
  drops, the phone rings, tuan: "this one cannot wait until seven." Violet: somebody is always on call. Grey: many
  streams start again by themselves. on call: still ready to fix it, day and night.
- Source: made up ("what if"). Spark for the restart. On call: a stream has no end, so it can fail at any hour.

### 1-06-the-late-one

- Reader gets: an event has two times: when it happened (event time) and when the program sees it (processing
  time). A late event belongs to an hour that the stream has already counted.
- Caption: and what if a phone has no signal, and an event comes two hours late?
- Page: One card: booking 10, checked_in, happened 20:38 (event time), arrived 22:38 (processing time). The stream
  counts check-ins in three boxes, one per hour: two are counted and closed. A blue arrow shows where the event belongs, a dashed one where
  it comes. tuan must open the box for 20:00 again. Grey: late events can miss a batch too. this one is in time for
  6:00.
- Source: the event table for 20:38, 22:38 is made up ("what if"). Flink for the two times.

### 1-07-so-far

- Reader gets: a fast number is provisional: it is the number so far. It may change when late events come, and the
  page must say so.
- Caption: so a fast number is a number "so far". the page must say it.
- Page: "what if one event comes late?" The same page at 21:00 (0 so far), 22:39 (1 so far) and 6:00 the next day
  (1, counted by the batch). linh: "which one is wrong?" an: "neither. the first one was early, and it said so."
- Source: the event table, with the made-up arrival of 1-06. Spark for a late event that updates an old count.

### 1-08-two-paths

- Reader gets: lambda runs a stream for now and a batch for the correct number later, with two programs for one
  number. Kappa keeps the events and has one program: it plays them again when needed.
- Caption: can we have both? fast now, and corrected at night.
- Page: Lambda: tap and bucket, program 1 and program 2, one page with "so far" and "corrected". "usually every rule is
  written twice". Grey: a rule is, for example, to leave out cancelled stays, and lambda and kappa are only names. Kappa: the events are kept, one tap, one program,
  one page with "so far" and "played again: corrected". For a new rule the program starts again from the
  first event, through the same tap. tuan: "one program is easier. but playing a year of events again takes
  a while."
- Source: Microsoft for both designs. "corrected", not "exact": the source says "more accurate". "usually", because
  some tools take the same code for a stream and for a batch (Spark).

### 1-09-who-needs-it

- Reader gets: ask who acts on the number, and how fast. A stolen card or a cancelled stay needs an answer at once,
  a call to a late guest can wait a few minutes, and revenue per day can wait until tomorrow (latency).
- Caption: who acts on the number, and how fast?
- Page: A line from "at once" (a program stops a stolen card, a program tells the host about a
  cancelled stay) over "in minutes" (which guest is late today: bao, sales, calls the guest) to "tomorrow" (revenue per day). linh: "at 10:05 i would change nothing. 6:00 is fine." an: "then you
  get the bucket." The wrong choice, both ways: with a bucket for the stolen card, 6:00 is too late. With a tap for
  revenue per day, tuan gets up at 3:00 for nothing.
- Source: made-up cases, and the playbook: stream when someone acts on it by the second.

### 1-10-which-one-when

- Reader gets: if nobody acts within minutes, take batch. If a few minutes late is fine, take micro-batch. If
  somebody must act on each event at once, take a stream.
- Caption: start with the bucket. open the tap only for a reason.
- Page: Batch (start here): nobody acts on the number within minutes. Micro-batch: somebody acts during the day,
  and a few minutes late is fine. Stream: a person or a program must act at once, and somebody is on call.
- Source: the playbook: "start with batch".

### 1-11-what-an-learned

- Reader gets: batch works through a pile on a schedule. A stream handles each event as it comes. If nobody acts
  within minutes, take batch.
- Caption: what an learned
- Page: Three takeaways, then "in one breath": batch works through a pile on a schedule, a stream handles each
  event as it comes, and if nobody acts within minutes, i take batch.
- Source: the pages before.
