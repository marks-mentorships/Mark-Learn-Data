# SCD types vs snapshots

Card text: Type 1 forgets, type 3 keeps one old value, type 2 adds a row per change, a daily copy keeps every day. Pick by what people will ask about the past.

A short comic, 12 pages. The shared rules are in `comics/BRIEF.md`. Course: `data-modeling`.

## Story

One home, Train Street Flat, has had three prices. Three people ask three questions: what is the price now,
what was it before, and what was it on 4 January? Pages 1-02 to 1-05 let four methods answer the same three
questions. Pages 1-06 and 1-07 count what each method costs in rows. Pages 1-08 and 1-09 show what each one
misses. Page 1-10 sorts out the word "snapshot", and 1-11 gives the choice in one table.

**The three questions** come back on 1-02 to 1-05 as slips with a tick or a cross: now (900,000), before
(700,000), on 4 January (600,000). They sit in a different place on each page.

**People:** an, analyst. tuan, engineer. linh, founder. hoa, marketing. bao, sales.

## Data

All from `data/` of the public repo `learn_data_modeling`, checked with DuckDB on 2026-12-24.

| Fact | Value | From |
| --- | --- | --- |
| Listing 8, Train Street Flat | 600,000 from 2019-10-26, 700,000 from 2020-02-01, 900,000 from 2020-05-20 | `listing_changes.csv` |
| Booking 43 | listing 8, made on 2020-01-04, 5 nights, 3,000,000 (5 x 600,000) | `bookings.csv` |
| Booking 43 joined to the three versions on the home only | 3 rows, `amount_vnd` adds up to 9,000,000 | query |
| The same join with `created_at >= valid_from` and `< valid_to` | 1 row, 3,000,000 | query |
| Copy of 2020-01-04, homes 7, 8, 9 | 1,300,000, 600,000, 450,000 | query |
| Copy of 2020-05-19, homes 7, 8, 9 | 1,500,000, 700,000, 450,000 | query |
| Copy of 2020-06-30, homes 7, 8, 9 | 1,500,000, 900,000, 450,000 | query |
| 24 homes, 2019-10-07 to 2020-06-30 | overwrite 24 rows, a row per version 40, a copy a day 6,148 (268 days) | query |
| Why not 24 x 268 | the homes were added during October, the last on 2019-10-31 | query |
| Nights booked in listing 8, cancelled and pending left out | January 18, February 6, March 17 (2020) | query |
| Ten million guests, a copy a day | 10,000,000 x 365 = 3,650,000,000 rows a year | arithmetic, made-up table |

## Sources

- K152: Kimball Group, design tip 152: <https://www.kimballgroup.com/2013/02/design-tip-152-slowly-changing-dimension-types-0-4-5-6-7/>
- K1, K2, K3, KP: Kimball techniques, pages [type 1](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-1/),
  [type 2](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-2/),
  [type 3](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/type-3/),
  [periodic snapshot](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/periodic-snapshot-fact-table/)
- D1: dbt, snapshots: <https://docs.getdbt.com/docs/build/snapshots>
- DZ: Debezium, features: <https://debezium.io/documentation/reference/stable/features.html>
- D2: dbt, `hard_deletes`: <https://docs.getdbt.com/reference/resource-configs/hard-deletes>

## Pages

### `0-01-cover`

- **Reader gets:** one home and four ways to remember its price: type 1, type 2 and type 3 of a slowly changing dimension, and a copy a day.
- **Title:** "scd types vs snapshots". Line: "one home, four memories".
- **People:** an, next to the house.
- **Draw:** the house with a price sign, 900,000. Under it four memories: type 1 (one price), type 3 (two prices), type 2 (three rows), a copy a day (a thick stack).
- **Accent:** violet behind the price on the house.

### `1-01-three-questions`

- **Reader gets:** one home has had three prices, so people ask three questions: what is it now, what was it before, and what was it on 4 January? a table that changes now and then like this is a slowly changing dimension (SCD).
- **Caption:** "one home, three prices, and three questions about them."
- **People:** bao, sales; linh, founder; hoa, marketing.
- **Draw:** a big house front with a board: 600,000 and 700,000 struck out, 900,000, each with its first day. Grey note that explains SCD.
- **Bubbles:** bao "what is it now?" linh "what was it before?" hoa "what was it on 4 january?"
- **Source:** the prices are in the data table. The term: K152.

### `1-02-type-1-forgets`

- **Reader gets:** type 1 overwrites the old value, so there is one row and only one answer. type 0 is the opposite: the first value stays for ever.
- **Caption:** "type 1 writes the new price over the old one."
- **People:** tuan, engineer; an, analyst.
- **Draw:** a one-row table. The old prices are rubbed out next to 900,000. Three slips in a row: tick, cross, cross. A small box for type 0, 600,000: "right for 4 january, but only by luck".
- **Accent:** violet behind 900,000.
- **Bubbles:** tuan "one UPDATE, and i am done." an "and nobody can ask about january."
- **Source:** K1 (overwrites, destroys history), K152 (type 0).

### `1-03-type-3-one-step-back`

- **Reader gets:** type 3 adds a column for the value before, so it answers two questions, and everything older is gone.
- **Caption:** "type 3 adds a column: the price before this one."
- **People:** an.
- **Draw:** the same row on three dates. Each new price pushes the old one into the second column, and 600,000 falls out into a bin. Grey: "one row, drawn on three dates". Three slips stacked on the right: tick, tick, cross.
- **Accent:** blue arrow into the bin.
- **Bubble:** an "i can go one step back. not two."
- **Source:** K3 (a new attribute keeps the old value, used relatively rarely).

### `1-04-type-2-all-three`

- **Reader gets:** type 2 adds a row per version with dates, and answers all three questions, if the join uses the dates.
- **Caption:** "type 2 adds a row for each new price, with dates."
- **People:** hoa, an.
- **Draw:** three rows with price, `valid_from`, `valid_to`; each row has an arrow to the question it answers. Grey: `valid_to` is the day the next price starts, 9999-12-31 means no end yet. Below, booking 43 (5 nights) joined two ways: on the home only (3 rows, 9,000,000, cross) and on the home and the day (1 row, 3,000,000, tick).
- **Accent:** violet behind the row of 600,000.
- **Bubbles:** hoa "one booking, three times?" an "the dates pick the right row."
- **Source:** K2 (new row, effective date and expiration date), queries.

### `1-05-a-copy-a-day`

- **Reader gets:** a daily snapshot copies the whole table every night. each answer is a join on the day, and for "before" you first find the day it changed.
- **Caption:** "or copy the whole table every night, and join on the day."
- **People:** tuan.
- **Draw:** a stack of 268 lines, one per night. Three copies are pulled out, each at its true height in the stack, and show homes 7, 8 and 9.
- **Accent:** violet behind home 8 on 4 January.
- **Bubble:** tuan "for "before", take the last night before the price changed."
- **Source:** queries.

### `1-06-count-the-rows`

- **Reader gets:** the same 24 homes over 268 days take 24 rows with type 1, 40 rows with type 2, and 6,148 rows with a copy a day.
- **Caption:** "the same 24 homes, the same 268 days."
- **People:** bao, an.
- **Draw:** one dot per row, all at the same size: 24 dots, 40 dots, 6,148 dots (106 x 58).
- **Accent:** violet behind "6,148 rows".
- **Bubbles:** bao "did so much change?" an "no. only 16 changes. the rest are repeats."
- **Source:** queries. 40 versions minus 24 first versions is 16 changes.

### `1-07-at-ten-million`

- **Reader gets:** with 24 homes nobody cares, but a daily snapshot of ten million guests is 3.65 billion rows a year.
- **Caption:** "for 24 homes nobody cares. what if it is ten million guests?"
- **People:** linh, tuan.
- **Draw:** a tower of 365 lines, one per nightly copy, next to the sum. Beside it type 2 at the same scale: one line and a short piece for the changes.
- **Accent:** violet behind the result.
- **Bubbles:** linh "and how many guests really change?" tuan "usually few. type 2 writes only those."
- **Source:** arithmetic. The table is made up, and the page says "what if".

### `1-08-two-changes-before-lunch`

- **Reader gets:** a nightly copy sees only the last value of the day, and so does a type 2 table built from it. a log of every change (log-based change data capture, CDC) keeps both.
- **Caption:** "what if the price changes at 9:00, and again at 11:00?"
- **People:** bao, an.
- **Draw:** a time line from top to bottom: 8:00 900,000; 9:00 950,000; 10:00 bao sells a night; 11:00 1,000,000; 24:00 the copy. On the right, under "kept from this day", what each method kept. Grey: "a made-up day".
- **Accent:** violet behind the 950,000 that the log kept.
- **Bubbles:** bao "at which price did i sell?" an "the copy does not know. the log does."
- **Source:** D1 (a snapshot records only the state at the next run, and is meant to run between hourly and daily). DZ (reading the log captures every change).

### `1-09-the-home-that-left`

- **Reader gets:** when a row is deleted, the daily copy stops showing it. a type 2 table needs someone to close the row, and a dbt snapshot ignores deletes unless you set `hard_deletes`.
- **Caption:** "what if the home is deleted?"
- **People:** an.
- **Draw:** left, two nightly copies: home 8 is in the first and missing in the second. Right, the type 2 row that still ends on 9999-12-31, so "now" still says 900,000. Below, the three `hard_deletes` settings.
- **Accent:** blue circle around 9999-12-31.
- **Bubble:** an "the home still looks open, until a job closes the row."
- **Source:** D2 (ignore is the default, invalidate closes the row, new_record adds a row; dbt 1.9 and later).

### `1-10-three-things-called-snapshot`

- **Reader gets:** three things are called snapshot: a dbt snapshot is a type 2 table, a daily snapshot is a full copy per day, and a periodic snapshot is a fact table with a row per home and period, such as a month.
- **Caption:** three things are called "snapshot".
- **People:** tuan, an.
- **Draw:** three bands. Each has a few real rows, what one row is, and "take this when ...".
- **Accent:** violet behind the heading "dbt snapshot", because it is not a copy.
- **Bubbles:** tuan "we already have a snapshot." an "good. which one?"
- **Source:** D1 (dbt snapshots implement type 2), KP (the period is a day, a week or a month; a row also when nothing happened).

### `1-11-what-an-learned`

- **Reader gets:** a typo, or nobody asks about the past: type 1. prices that reports must remember: type 2. one step back: type 3. a small table and simple queries: a copy a day.
- **Title:** "what an learned".
- **People:** an.
- **Draw:** a table with "if ..." and "take ...". Type 3 is in grey, because it is rare (K3). Grey line: "type 3 is rare. types 4 to 7 split or mix these ideas." (K152)
- **Bottom:** "in one breath:" type 1 forgets, type 3 keeps one step, type 2 keeps a row per change, a daily copy keeps every day: pick by what people will ask.
