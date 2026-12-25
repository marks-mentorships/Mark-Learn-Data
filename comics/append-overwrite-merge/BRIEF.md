# Append, overwrite, merge

Card text: Sooner or later, the same job runs twice. Append, overwrite a day, or merge by id: see which ones keep the table right, and when to take each.

Course: `ingestion`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

What if the job that copies the bookings of 4 January runs twice? linh (founder) sees 9,000,000 VND, the app
says 4,500,000. tuan (engineer) finds out why a second run is normal. Then an (analyst) and tuan try three ways to
write the same two rows, look for the blind spot of each, and test them on a job that runs a day late and on all
of March. The turn is 1-06: booking 44 changes on 8 January, but it lies in the box of 4 January, so a new idea is
needed. 1-10 decides with two questions: do the rows change later, and can you get the whole day again?

One picture comes back: the same two cards, 43 and 44, and where they go.

- append is a **pile**: new cards go on top, and nobody looks at the cards below.
- overwrite is a **box with a day on it**: empty it, fill it again.
- merge is a **rack of numbered slots**: card 44 can only go into slot 44.

Words: the *job* is the program, a *run* is one time that it works, *doubles* are rows that are in the table twice.
The money is "bookings made on 4 january", never "revenue": other comics use revenue for finished stays.
No `state` on the pages before 1-06.

| Page | Main shape | The question it leaves open |
| --- | --- | --- |
| 0-01 | pile, box, rack after run 2 | which one grew? |
| 1-01 | the app next to a report | why did it run twice? |
| 1-02 | a strip of steps that breaks | then what did the second run do? |
| 1-03 | one tall pile | what should it do? |
| 1-04 | a lift button, and two rows of piles | how do i build that? |
| 1-05 | one box in three moments, seen by the job and by linh | what if a row of an old day changes? |
| 1-06 | a rack of slots | so merge is always right? |
| 1-07 | three columns | and when i run it late? |
| 1-08 | two order slips | and a whole month? |
| 1-09 | the calendar of March 2020 | which one do i take? |
| 1-10 | three wide boxes | |
| 1-11 | recap | |

Boundary: "Full load, incremental, CDC" is what you fetch, this comic is how you write it. Ingestion 3-02, 3-04, 4-03,
4-09, airflow 2-10, dbt 3-05, python 3-09 and the playbook show parts of it with row counts before and after. None of
them says when to take which. Their drawings are not repeated here.

## Data

From `data/bookings.csv` of `learn_data_modeling`, run with DuckDB on 2026-12-25. `created_day` is the date of
`created_at`.

```sql
CREATE TABLE app AS
SELECT id, created_at, created_at::date AS created_day, state, amount_vnd FROM 'data/bookings.csv';

SELECT id, amount_vnd FROM app WHERE created_day = '2020-01-04';                     -- 43: 3000000, 44: 1500000
SELECT count(*), sum(amount_vnd) FROM app WHERE created_day = '2020-01-04';          -- 2, 4500000
SELECT count(*) FROM app WHERE created_day < '2020-01-04';                           -- 42
SELECT count(*) FROM app WHERE created_day = '2020-01-05';                           -- 0
SELECT id FROM app WHERE created_day = '2019-12-31';                                 -- 40, 41, 42
SELECT created_day, count(*) FROM app
WHERE created_day BETWEEN '2020-03-01' AND '2020-03-31' GROUP BY 1 ORDER BY 1;       -- 29 days, 79 bookings
SELECT sum(amount_vnd) FROM app WHERE created_day BETWEEN '2020-03-01' AND '2020-03-31';  -- 240550000
```

Bookings per day in March 2020, from 1 to 31 (1 March is a Sunday):
3 4 0 5 4 2 4 3 0 1 3 1 3 2 4 1 3 1 2 2 5 1 6 3 1 1 5 2 4 2 1.

The three ways, run on a table `bookings` that starts with the 42 older rows. `new_rows` holds the rows of the day.

```sql
-- append
INSERT INTO bookings SELECT * FROM new_rows;
-- overwrite one day
BEGIN;
DELETE FROM bookings WHERE created_day = '2020-01-04';
INSERT INTO bookings SELECT * FROM new_rows;
COMMIT;
-- merge on a key
MERGE INTO bookings AS b USING new_rows AS n ON b.id = n.id
WHEN MATCHED THEN UPDATE
WHEN NOT MATCHED THEN INSERT;
```

| Rows of 4 January after run | 1 | 2 | 3 | 4 | 5 |
| --- | --- | --- | --- | --- | --- |
| append | 2 (4,500,000) | 4 (9,000,000) | 6 | 8 | 10 (22,500,000) |
| overwrite | 2 | 2 | 2 | 2 | 2 (4,500,000) |
| merge | 2 | 2 | 2 | 2 | 2 (4,500,000) |

- Overwrite, seen from a second connection: after the `DELETE` it still sees 2 rows, and after `COMMIT` 2 rows. The job
  itself sees 0 rows after the `DELETE`. With `ROLLBACK` after the `DELETE`, the 2 old rows are still there.
- All days of March loaded again into a table that already holds March: append gives 158 rows and 481,100,000, overwrite
  and merge give 79 rows and 240,550,000. 3 and 9 March have no bookings, so 29 days double, not 31.
- `SELECT DISTINCT ON (id) *` on the appended table gives 2 rows and 4,500,000 again.

Made up, and the page says so:

- 1-06, 8 January 2020, the day of `comics/BRIEF.md`: 44 goes from confirmed to checked_out, 45 is new, pending. The batch
  holds the rows that changed that day. Merge, run twice: 43 checked_out, 44 checked_out, 45 pending, 45 rows both times.
  Overwriting only 8 January leaves 44 confirmed.
- 1-07, "what if": 42 (made on 31 December) reaches the app on 4 January. Overwriting 4 January leaves it out. The app
  deletes 43: a merge with all other rows still keeps 43. A row with `NULL` as id, merged twice, is in the table twice.
- 1-08, "what if": the run of 5 January breaks, and tuan runs the job again on 6 January.

## Sources

Opened on 2026-12-25.

- S1, Airflow best practices: https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html . Tasks should give
  the same outcome on every re-run. An `INSERT` in a re-run can lead to duplicate rows: use UPSERT, or read and write
  one partition. `now()` in a task gives a different outcome on each run.
- S2, Airflow tasks: https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/tasks.html . A failed task with retry
  attempts left is scheduled again. Task instances die once in a while, for example when a worker runs out of memory.
  How often it retries is a setting, and the default is 0
  (https://airflow.apache.org/docs/apache-airflow/stable/configurations-ref.html), so on 1-02 tuan says "i told it to try again".
- S3, Airflow DAG runs and backfill: https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/dag-run.html and
  https://airflow.apache.org/docs/apache-airflow/stable/core-concepts/backfill.html . A run can carry the time range it works on
  (its data interval), so the job does not have to ask the clock. A backfill creates runs for past dates.
- S4, Postgres transactions: https://www.postgresql.org/docs/current/tutorial-transactions.html . All or nothing, and others see
  nothing of it before it is complete.
- S5, Postgres `MERGE` and `INSERT`: https://www.postgresql.org/docs/current/sql-merge.html and
  https://www.postgresql.org/docs/current/sql-insert.html . Upsert is "UPDATE or INSERT". `WHEN NOT MATCHED BY SOURCE` can
  delete rows, but it is an extension to the standard: the page says "a plain merge".
- S6, dbt: https://docs.getdbt.com/docs/build/incremental-strategy and https://docs.getdbt.com/docs/build/incremental-models .
  Append is simple, costs little and does not check for doubles. Merge updates known keys and inserts new ones.
  Key columns must not be `NULL`. An example filter reads the last 3 days again.
- The answer agrees with the three fixes in the ingestion chapter of the data stack playbook: upsert on a key, overwrite
  a date partition, or remove duplicates later.

## Pages

Reader gets, copied from `src/`:

- 0-01: the same job ran twice. An append adds the rows again, and an overwrite or a merge leaves the table as it was after the first run.
- 1-01: a job that copies new rows can run twice. The report then shows 9,000,000 VND instead of 4,500,000, and nothing in the report warns you.
- 1-02: a retry is normal: a job can write its rows and crash before it reports success, and the scheduler cannot see the difference, so if it is set to try again, it runs the job a second time.
- 1-03: append adds the new rows and never looks at the old ones. It is simple and fast, and a second run adds the same rows again.
- 1-04: a job is idempotent when, with the same input, one run or five runs leave the same table.
- 1-05: overwrite deletes one day and writes it again (delete+insert). In one transaction all of it happens or nothing, so nobody sees an empty day.
- 1-06: a merge compares rows by a key, here the id: a known id is updated, a new id is inserted. This is also called an upsert.
- 1-07: append keeps the doubles until somebody drops them by id, overwrite misses a late row of an older day, and a plain merge keeps deleted rows and needs a real key.
- 1-08: a job that asks the clock which day it is loads another day when it runs late, so give it the day as a parameter.
- 1-09: a backfill runs the job again for days in the past. With an idempotent job March stays at 79 bookings, with append it becomes 158.
- 1-10: append for events that never change, overwrite for a day you can fetch again in full, merge for rows that change later.
- 1-11: plan for the second run: make the write idempotent by overwriting a whole day or merging on a key, and append what never changes.

Bubbles are in quotes.

| Page | Caption | People | Drawing and exact data | Sources |
| --- | --- | --- | --- | --- |
| 0-01 | append, overwrite, merge. what if the same job runs twice? | one, unsure, on the pile | after run 2: a pile 43, 44, 43, 44 (the last two violet), the box "4 january" with 43 and 44, a rack with 43 and 44 | data |
| 1-01 | what if the job that copies the bookings of 4 january runs twice? | an, analyst "the app has only half of that." tuan, engineer "why did my job run twice?" linh, founder "so which number is right?" | the app, columns booking and price: 43 3,000,000, 44 1,500,000, total 4,500,000 VND. An arrow "the job, 2 runs". The report: 9,000,000 VND, "run 2: ok" | data |
| 1-02 | the first run did its work. then it crashed before it said "done". | tuan "it cannot see that the rows are in. i told it to try again, so it does." | read 2 rows, write 2 rows, crash, a dashed "done". 43 and 44 are already in the table behind the report. The scheduler starts run 2 (blue) | S1, S2 |
| 1-03 | append: put the new rows on top. nobody looks at the rows below. | an "simple and fast. but it cannot see that 43 is already there." | the `INSERT`, and a pile: 42 older rows, run 1, run 2 | data, S6 |
| 1-04 | press a lift button five times. you still get one lift. | one, presses the button | a lift. The word idempotent. Rows after each run: append 2, 4, 6, 8, 10, idempotent 2, 2, 2, 2, 2. Two ways to build it: overwrite and merge | data, S1 |
| 1-05 | overwrite: empty the box of 4 january, then fill it again. | linh looks, tuan "and if the job crashes after the DELETE, the old rows are still there." | what the job sees: the box before run 2, after DELETE, after INSERT, the last two in one transaction. Below: what linh sees, never empty | data, S1, S4 |
| 1-06 | then booking 44 changes, four days later. merge finds it by its id. | tuan "i fill the 8 january box, and miss 44 in the 4 january box." an "run it again: 44 goes into slot 44 again. nothing grows." | 8 january, a made-up day: 44 checked_out (update, it was confirmed) and 45 pending (insert) go into the rack 42 to 45, with the heads id and state of the booking. key, upsert | data, S5, S6 |
| 1-07 | so is one of them always right? no. each one has a blind spot. | nobody | three columns: the doubles stay, 42 comes late and the job fills only the box of 4 january, 43 is deleted in the app, or a row has no id. One repair each. Grey: "merge: compare updated_at, so an old version never wins.", as in ingestion 3-04 and capstone 1-10 | data, S5, S6 |
| 1-08 | what if a run breaks, and tuan starts the job again one day later? | an "give the job its day. with "yesterday", i can never run last march again." | "copy yesterday" next to "copy 2020-01-04". On 5 january both aim at 4 january and break. On 6 january the first one copies 5 january, 0 bookings, and 4 january stays empty. The second one copies 43 and 44 | data, S1, S3 |
| 1-09 | what if the prices of march were wrong? run the same job again for all 31 days. | tuan "i give the job one day at a time. and if i run march again, it is still 79." | the calendar of March 2020 with the bookings per day, none on 3 and 9 march. A backfill: run a job again for past days. append 79 + 79 = 158, each booking twice. overwrite or merge 79 | data, S3 |
| 1-10 | two questions: do rows change later? can you get the whole day again? | an "a small table? overwrite all of it, every time." | three boxes with pile, box and rack. append: rows never change, like clicks, and you cannot get the day again; drop doubles by id. overwrite: a whole day again, old days do not change. merge: old rows change later, each row has its own id | 1-03 to 1-07 |
| 1-11 | what an learned | an | three takeaways, and "in one breath", one sentence with all three ways | all pages |

The repair for a deleted row on 1-07, a mark in the app, is the same advice as on page 1-10 of "Full load, incremental, CDC".
