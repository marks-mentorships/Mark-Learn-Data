# Four data jobs, one booking

Card text: The data engineer brings the data in, the analytics engineer cleans it, the analyst answers with it, and the data scientist predicts. One booking visits all four.

Course: `capstone`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

linh (founder) writes a job ad for one "data person". an (analyst) counts four jobs in it. The comic follows
booking 44 through the four jobs, and each one shows it in another shape: a raw row, a clean row in a table, a part of
a bar in a chart, a clue for a guess. Then a query and a wrong number show what each job worries about. Page 1-09 puts
the jobs back into one or two people, because small companies work like that. Page 1-10 helps the reader to choose.

New people: vy, analytics engineer, and huy, data scientist. In the other comics tuan also builds the app, and an also
builds the tables. Page 1-09 says so, with hats.

What comes back: booking 44 on every page of a job, and a "hands over" ticket at the bottom of 1-03 to 1-06.

| Page | Main shape | The question it leaves open |
| --- | --- | --- |
| 0-01 | four people behind one desk, one long row on it | what does each one see? |
| 1-01 | a job ad with four numbers next to it | which four? |
| 1-02 | one row as a big card, a question at each field | who answers these questions? |
| 1-03 | three columns, top to bottom: source, load, raw table | raw rows are here. can we use them? |
| 1-04 | three names run into one wide table | what do we do with the clean table? |
| 1-05 | one big bar chart, full width | that was the past. what comes next? |
| 1-06 | a table of old guests, then a time line with a guess | do the four use different tools? |
| 1-07 | one result in the middle, a person at each corner | what happens when a number is wrong? |
| 1-08 | four places under each other, people on the right | do we need four people for this? |
| 1-09 | few sources and stacked hats, many sources and four people | which job is for me? |
| 1-10 | four cards with "take this job when you like" | |
| 1-11 | a short list | |

## Data

From `learn_data_modeling/data`, checked with DuckDB on 2026-12-25. In all queries `b` is `bookings.csv`, `p` is
`payments.csv`, `r` is `reviews.csv`, `e` is `booking_events.csv`.

Revenue means finished stays (`state = 'checked_out'`), as in the data modeling comic. Here a stay counts in the month
it was booked.

**Booking 44.** user 5 (Jia Koh), listing 2, booked 2020-01-04 10:30 on the web, 1,500,000, checked_out.

- `SELECT event, happened_at FROM e WHERE booking_id = 44`: booked 2020-01-04 10:30, confirmed 11:30, checked_in
  2020-01-14 17:47, checked_out 2020-01-15 11:46.
- `SELECT * FROM p WHERE booking_id = 44`: one payment, id 59, 1,500,000. `SELECT * FROM r WHERE booking_id = 44`: one
  review, id 15, 5 stars. The rows with the *id* 44 in these two files belong to other bookings.

**The raw and the clean rows (1-03, 1-04).** `WHERE b.id IN (44, 45, 46)`:

| booking | state | payments | paid | rating | revenue |
| --- | --- | --- | --- | --- | --- |
| 44 | checked_out | 1,500,000 | 1,500,000 | 5 | 1,500,000 |
| 45 | cancelled | none | 0 | none | 0 |
| 46 | checked_out | 1,980,000 and 4,620,000 | 6,600,000 | none | 6,600,000 |

The users of the three are 5, 9 and 28. Reviews of 47 and 49: 4 and 5 stars. `clean_bookings` is a name made up for this
comic. Its `...` stands for the other columns of a booking, such as `created_at`, which 1-05 and 1-06 need.

**Revenue per month (1-05).**

```sql
SELECT strftime(created_at, '%Y-%m') AS month,
    sum(amount_vnd) FILTER (state = 'checked_out') AS finished,
    sum(amount_vnd) FILTER (state IN ('confirmed', 'pending', 'checked_in')) AS not_finished
FROM b GROUP BY 1 ORDER BY 1;
```

| month | finished | not finished |
| --- | --- | --- |
| 2019-11 | 35,050,000 | |
| 2019-12 | 57,200,000 | |
| 2020-01 | 133,200,000 | |
| 2020-02 | 172,000,000 | |
| 2020-03 | 207,650,000 | |
| 2020-04 | 181,650,000 | |
| 2020-05 | 161,600,000 | 12,150,000 |
| 2020-06 | 45,400,000 | 122,950,000 |

May has unfinished stays too, so the page never sets June with them against May without them. With them May is
173,750,000 and June 168,350,000, if nobody cancels. Of the 122,950,000 in June, 101,250,000 checks in in July. The
last booking is from 29 June, so "today" on this page is 30 June.

**The guess (1-06).** Cut-off dates: 1 March for the old rows, 1 May for the guess.

```sql
WITH f AS (SELECT user_id, count(*) AS n FROM b WHERE created_at < '2020-03-01' GROUP BY 1),
l AS (SELECT DISTINCT user_id FROM b WHERE created_at >= '2020-03-01' AND created_at < '2020-05-01')
SELECT n >= 4, count(*), count(l.user_id) FROM f LEFT JOIN l USING (user_id) WHERE user_id IS NOT NULL GROUP BY 1;
```

- 11 guests had 4 or more bookings, and 9 of them booked again in March or April. The page says "about 8 in 10":
  11 guests are too few for a finer number.
- Honest limits: the guests with fewer bookings came back as often (33 of 41), and in May and June it was 26 of 36.
  The page prints the second one, 26 of 36, as huy's check: about 7 in 10. It is the same query with the dates
  2020-05-01, 2020-05-01 and 2020-07-01. So the number of bookings is a weak clue. The page calls it "a
  machine learning model", because a dbt model is another thing (`bronze-silver-gold`), says that guests with fewer bookings came back as often, and
  never says that more bookings make a guest more likely to return.
- Shown: 19 Marcus Koh 6 yes, 1 Trang Phan 4 no, 34 Ha Phan 4 yes.
- Jia Koh has 5 bookings before 1 May (11, 44, 148, 151, 253) and books again on 6 June (360).

**The bookings of user 5 (1-07).** `SELECT id, created_at, state FROM b WHERE user_id = 5 ORDER BY id`:
11 2019-11-28 22:13 cancelled, 44 2020-01-04 10:30 checked_out, 148 2020-03-02 12:56 checked_out, 151 2020-03-04 12:45
checked_out, 253 2020-04-14 22:33 checked_out, 360 2020-06-06 12:39 confirmed. The page leaves the seconds out: all are 00.

**The wrong number (1-08).** The failed load is made up ("what if"). The states are real:

```sql
SELECT b.id, arg_max(event, happened_at) FROM b JOIN e ON e.booking_id = b.id
WHERE b.created_at >= '2020-01-01' AND happened_at < '2020-01-16 06:00' GROUP BY 1;
```

On 16 January at 6:00, booking 44 is the only booking of January that is finished, and some December bookings are not
finished either: 28,500,000 of the later 57,200,000. So January should show 1,500,000. One
day before, 44 was still `checked_in`. If the load of that night fails, the warehouse still says `checked_in`, and
January shows 0. The small bars on this page are the other two months in that
stale warehouse: November 35,050,000 and December 28,500,000 (`event = 'checked_out' AND happened_at < '2020-01-15
06:00'`, grouped by the month of `created_at`).

## Sources

Opened on 2026-12-25.

- S1, Mark's post on the analytics engineer: https://aehandbook.substack.com/p/i-tell-people-im-an-ae-so-wtf-does .
  The data engineer fetches and loads, the analytics engineer transforms, analyst and scientist use the result. Five
  sources are fine for one person, fifty are too many. In a small company the lines are blurry.
- S2, Mark's post on levels and lanes: https://aehandbook.substack.com/p/there-are-levels-to-sql-and-python . One row
  passes through all the jobs. All of them use SQL and Python, and each lane cares about something else: the definition
  (analyst), the grain of a training row and leakage (scientist), grain and tests (analytics engineer). Pick a lane,
  then climb it.
- S3, Microsoft: https://learn.microsoft.com/en-us/training/modules/explore-roles-responsibilities-world-of-data/2-explore-job-roles .
  Data engineers build and watch pipelines. Data analysts explore data and make charts that help to decide. One person
  may have several roles, and companies define the roles differently.
- S4, dbt: https://www.getdbt.com/what-is-analytics-engineering . Analytics engineers transform, test, document and
  deliver clean tables. Analysts spend their time on the analysis.
- S5, O*NET: https://www.onetonline.org/link/summary/15-2051.00 . Data scientists test models to make sure that they
  predict well.
- S6, scikit-learn: https://scikit-learn.org/stable/common_pitfalls.html . Data leakage: the model learns from
  information that is not there yet when it has to predict.

## Pages

### `0-01-cover`

- Reader gets: four data jobs look at the same booking, and each one sees something else: a row to fetch, a table to clean, a bar to explain, a guess to make.
- One line of text: "one row. what do you see in it?"
- Drawing: tuan, vy, an and huy behind one long desk. The row of booking 44 lies across the desk. A thought over each
  head: raw row, clean table, bar chart, "again?". The job names stand on the front of the desk.

### `1-01-we-need-a-data-person`

- Reader gets: one ad for a "data person" often asks for four jobs: data engineer, analytics engineer, data analyst and data scientist.
- Caption: "linh wants to hire one data person. this is the job ad."
- People: linh, founder. an, data analyst.
- Drawing: the ad with four tasks. A number and a job name stand next to each task.
- Bubbles: linh "one person, please." an "that is four jobs."
- The fourth task explains its term: "use old data to guess who will book again (machine learning)".
- Grey: "a made-up job ad", and at SQL and python "two languages to work with data". Source: S3, S4, S5.

### `1-02-booking-44`

- Reader gets: every data job starts from a record that the app writes. Booking 44 is one row, and each of the four jobs asks another question about it.
- Caption: "all four jobs start with the same row. the app writes it when a guest books."
- People: Jia Koh, a guest, with a phone. Bubble: "booked!"
- Drawing: the row as a big card, one field per line. A question at four of the fields: created_at "who brings the new
  rows in, every night?", state "who writes down which states are revenue?", amount_vnd "who adds it up and says what it
  means?", user_id "who can tell if guest 5 will be back?"
- Grey: "later the app changes the state: confirmed, checked_in, checked_out. it is still the same row." and "vnd:
  vietnamese dong. revenue: the money we earn."
- Source: `bookings.csv`, S2.

### `1-03-data-engineer`

- Reader gets: the data engineer builds pipelines that load the data from every source, every night, and run again when a load fails. The result is raw tables in the warehouse.
- Caption: "tuan builds a pipeline: a program that brings the data in, every night."
- People: tuan, data engineer. Bubble: "one load failed. so the pipeline tries again."
- Drawing: three columns. Source on top, an arrow with a tick or a cross, the raw table below.
- Hands over: raw tables. Grey: "a made-up night". Source: S1, S3.

### `1-04-analytics-engineer`

- Reader gets: the analytics engineer cleans, joins and tests the raw tables, and writes down what revenue means. The result is one table that everybody uses.
- Caption: "vy turns three raw tables into one that people can trust."
- People: vy, analytics engineer. Bubble: "i write the rule down once. then we all count the same way."
- Drawing: three names run into one wide table. Under it the tests and the rule: "a finished stay
  (checked_out) counts its full price. every other state counts 0." The month is not part of the rule: 1-05 counts by month
  of booking, `bronze-silver-gold` by month of check-in.
- Grey: "NULL: there is no review".
- Hands over: a clean table. Source: S1, S4.

### `1-05-data-analyst`

- Reader gets: the data analyst answers a question with the clean table, and looks behind the number: June is low because most of its stays are not finished yet.
- Caption: "linh sees one low bar. an looks at the rows behind it."
- People: linh, an.
- Drawing: revenue per month as bars, finished stays only. Dashed boxes on May and June for the stays that are not
  finished. A dark slice in January is booking 44.
- Bubbles: linh "june is a disaster!" an "these stays are not finished. most of these guests arrive in july." (31 of
  the 35 unfinished June bookings check in in July or later: 30 in July, one on 2 August.)
- Hands over: an answer. Source: S3 and the query.

### `1-06-data-scientist`

- Reader gets: the data scientist makes one row per guest, learns from what guests did before, and predicts who will book again. A prediction is a guess with a number on it, and somebody has to check it later.
- Caption: "huy takes the same clean table and asks what comes next."
- People: huy, data scientist. Bubble: "it is only a guess. later i check it."
- Drawing: a table with old guests on 1 March and who was back by 30 April, a grey note that the clue is weak, then a time line with Jia Koh on 1 May and 6 June. Under it huy's check
  of all guests like this.
- Lines: "9 of 11 guests with 4 or more came back: about 8 in 10." Grey: "a machine learning model: a rule
  learned from old rows. this one is weak: guests with fewer came back as often."
- Hands over: a guess with a number. Source: S2, S5 and the query.

### `1-07-same-query-four-worries`

- Reader gets: all four jobs use SQL and Python, but they check different things: did it arrive, is each row there once, does it answer the question, and does the training row know the future (data leakage).
- Caption: "all four run the same query. each one worries about something else."
- People: tuan, vy, an, huy.
- Drawing: the query on `clean_bookings` and its six rows in the middle. One person at each corner with one worry. tuan "did
  the newest row arrive?" vy "is each id there only once?" an "booking 11 is cancelled. does it count?" huy "on 1 may this row
  was not there yet."
- Title of the query window: "a query: a question in SQL".
- Grey: "huy tests a guess for 1 may. a model that has seen later rows does well in this test and worse on new guests.
  this is called data leakage."
- Source: S2, S6.

### `1-08-the-number-is-wrong`

- Reader gets: when a number is wrong, walk back from the dashboard to the source (the data lineage). The break is between the last wrong place and the first right one.
- Caption: "what if january shows 0? they walk back, from the chart to the app."
- People: an, vy, tuan, each next to the place they check. an: "my chart is not broken. the table says 0 too." vy: "my
  rule is right. raw still says checked_in." tuan: "the app is right. last night my load failed. i run it again."
- Drawing: four places under each other with booking 44 in each. The break is between raw_bookings and the app.
- Title over the chart: "the chart on 16 january". Grey: "a made-up failed load", and "some december stays are not
  finished yet. in january, only booking 44 is." It says why these bars are not the bars of 1-05. Source: S1, S2 and the query.

### `1-09-many-hats`

- Reader gets: in a small company one person has several of these jobs, and with more sources the work splits into roles. So read the tasks in a job ad, not the title.
- Caption: "do we need four people? it depends on the size of the company."
- People: tuan and an with two hats each, then all four with one hat.
- Drawing: "a small company: 5 sources" on top ("one or two people can be enough"), "a big company: 50 sources" below ("one or two people are rarely enough").
- Grey: "a source: a place data comes from", "the same title can mean other tasks in another company." (S3)
- Line: "read the tasks in a job ad, not the title." Source: S1, S3.

### `1-10-which-one-when`

- Reader gets: choose the job by the work you like: running pipelines, putting tables in order, answering questions, or predicting. Start with one small project.
- Caption: "no job here is the best one. which work do you like?"
- People: an. Bubble: "first learn SQL and python. all four jobs use them."
- Drawing: four cards, each with booking 44 in the shape of that job, "take this job when you like" and a first project.
  - data engineer: "programs that move data while you sleep." / "load one public data set, every night."
  - analytics engineer: "order, clear names and clear rules." / "turn three messy tables into one clean one."
  - data analyst: "questions, and the people who ask them." / "answer one question with one chart."
  - data scientist: "statistics, and testing your own guesses." / "make guesses, wait, count the right ones."
- Source: S2. The first projects are our own ideas.

### `1-11-what-an-learned`

- Reader gets: the data engineer brings the data in, the analytics engineer makes it trustworthy, the analyst answers questions, the data scientist predicts, and in a small company one person does several of these.
- Lines: "one booking, four jobs: bring it in, clean it, explain it, predict with it." / "the SQL is the same. the
  worries are not." / "titles change from company to company. read the tasks."
- In one breath: "the data engineer brings the data in, the analytics engineer turns it into tables people can trust, the
  analyst answers questions with them, and the data scientist says what will probably come next, and in a small company
  one person does several of these."
- Source: the pages before.
