# Data tests vs data contracts: brief

Card text: A test finds bad rows after they land. A contract is agreed before the data is sent. Who finds out first, and who has to fix it?

Shared rules: `comics/BRIEF.md`, page rules 1 to 9 in `comics/analytics-stack/BRIEF.md`, table rules 11 to 19 in
`comics/data-modeling/BRIEF.md`. Course: `dbt`.

## The answer

A test finds bad rows after they have landed. A contract is agreed before the data is sent, so a change of shape can
stop in the app. Contracts for what others send you, tests for what is inside.

## The picture

A brick wall with a doorway. tuan's app is on the left, an's warehouse is on the right. The test (a lens) works on the
right of the wall, on rows that are in. The contract (a paper with two names under it) hangs on the left, in front of
the door. It is on 0-01, 1-02, 1-04, 1-06 and 1-10. `kit.js` holds the wall, the lens, the paper and the table.

## The story

- What if tuan renames `amount_vnd` to `price_vnd` in the app, on Friday 10 January at 17:00? The rename is made up,
  the bookings are real rows of `bookings.csv`.
- The load runs on work days at 5:00. So the first load after the rename is on Monday 13 January.
- The load keeps the old column and adds the new one. Bookings 49 and 50 arrive with `amount_vnd` NULL and the
  price in `price_vnd`. Without a test the dashboard shows nothing for Friday and Saturday.
- 1-01 is that Monday without a test. 1-02 is the same Monday with one.

## Words

- bigint and timestamp are explained in grey on 1-05, the first page that shows them.
- test: a query that looks at rows. contract: the agreement. contract check: the small program that compares a change
  with the contract. On 1-08 "model contract" is the dbt feature.
- "the app" is what tuan sends from. Do not call it the source: dbt uses that word for something else.
- The shape of a table is its columns and types. The content is its rows.

## Data

Queried from `bookings.csv` with DuckDB:

| id | listing_id | created_at | amount_vnd |
| --- | --- | --- | --- |
| 46 | 21 | Thu 2020-01-09 09:13 | 6,600,000 |
| 47 | 5 | Thu 2020-01-09 14:50 | 2,400,000 |
| 48 | 18 | Thu 2020-01-09 21:01 | 2,800,000 |
| 49 | 8 | Fri 2020-01-10 21:10 | 3,600,000 |
| 50 | 18 | Sat 2020-01-11 10:57 | 8,400,000 |

- Booked per day: Wed 8 Jan 1,800,000, Thu 9 Jan 11,800,000, Fri 10 Jan 3,600,000, Sat 11 Jan 8,400,000. Friday and
  Saturday together: 12,000,000. No booking on Sunday 12 January.
- 48 rows were created before Friday 10 January 6:00, 50 before Monday 13 January 5:00.
- Friday 17:00 to Monday 6:00 is 61 hours.
- `amount_vnd` is the price of the whole stay. The smallest one is 350,000, so a price of 0 is a "what if".

Run with dbt 1.12.8 and dbt-duckdb 1.12.0 on these 50 rows, model `fct_bookings` with an enforced contract
(`id`, `listing_id`, `amount_vnd`, all bigint), a `not_null` test on `amount_vnd` and a `unique` test on `id`:

| Change | Model contract | Build | Data tests |
| --- | --- | --- | --- |
| an renames the column in the SQL of the model | fails: `amount_vnd`, `missing in definition` | no build, the old table stays | both skipped |
| tuan renames the column in the app | passes: the column is still there | 50 rows | `not_null` fails with 2 rows, `unique` passes |

- A page that shows the event without a "what if" says "a made-up rename" in grey at the bottom left.

## Pages

### 0-01-cover
- Reader gets: a data test looks at rows after they came in, a data contract is agreed before they are sent.
- Text: "Data tests vs data contracts", "agree before the door, or look behind it?"
- Drawing: the wall with a doorway. On the left two people shake hands under a paper named contract. On the right one
  person holds a lens over rows 49 and 50, named test.

### 1-01-empty-on-monday
- Reader gets: when the app renames a column, nothing breaks loudly. The dashboard only stops showing the new bookings.
- Caption: what if tuan renames one column in the app on friday?
- People: tuan, engineer; linh, founder.
- Drawing: Friday 17:00, `amount_vnd` crossed out and `price_vnd` next to it. Below, Monday 9:00, linh's dashboard
  "booked per day, in VND": Wed 1,800,000, Thu 11,800,000, Fri and Sat empty.
- Bubbles: tuan "price_vnd is a nicer name." linh "i saw new bookings come in. where are they?"
- Source: query above.

### 1-02-the-test-finds-it
- Reader gets: a data test on the landed table fails before linh looks, but by then the bad rows are already in the
  warehouse.
- Caption: with a test, an knows at 6:00. but the bad rows are already inside.
- People: an, analyst.
- Drawing: times fri 17:00 rename, mon 5:00 load, 6:00 test, 9:00 linh. Below, the wall, and behind it `raw_bookings`
  with 46 to 50: `amount_vnd` NULL and `price_vnd` filled for 49 and 50. A lens on the two NULL cells.
- Bubble: an "found it. linh's table can wait until this is fixed."
- Grey: "no load at the weekend", "the load kept the old column and added a new one".
- Sources: dlt schema contract page (default mode: new columns are appended), dbt build page (a failed test on an
  upstream table skips the tables after it).

### 1-03-what-a-test-is
- Reader gets: a data test is a query that looks for bad rows, so no rows back means that it passes.
- Caption: a test is a query that asks for the bad rows.
- People: nobody.
- Drawing: `SELECT id, amount_vnd FROM raw_bookings WHERE amount_vnd IS NULL` in a window. Two answers: Friday 6:00,
  48 rows checked, no rows back, pass. Monday 6:00, 50 rows checked, 49 and 50 back, fail.
- Grey: "NULL: no value".
- Source: dbt data tests page ("If the data test returns zero failing rows, it passes").

### 1-04-what-a-test-cannot-do
- Reader gets: a test runs after the change, so it cannot warn the producer, the team that sends the data.
- Caption: the test told an. nobody told tuan.
- People: tuan and an, one on each side of the wall.
- Drawing: the wall with both of them. Above, a line from "friday 17:00, the rename" to "monday 6:00, the test fails",
  61 hours. Below each person what they must repair: tuan "change the app again", an "repair bookings 49 and 50".
- Bubbles: tuan "i did not know that somebody uses this name." an "i did not know that it would change."

### 1-05-the-contract
- Reader gets: a data contract is a page that the producer and the consumer of the data agree on: columns, types,
  meaning, owner, and how a change is announced.
- Caption: so they write one page together, before the next change.
- People: tuan and an, holding the page.
- Drawing: the page. "contract: bookings", "from the app to the warehouse", columns id, listing_id, created_at,
  amount_vnd with type and meaning, owner tuan, the rule for a change, two names.
- Grey: "often a small text file, kept with the code".
- Grey, under the page: "bigint: a whole number", "timestamp: a date and a time".
- Sources: Open Data Contract Standard: a YAML file with a schema, a team ("owner" is an example of a role) and support
  channels (one kind is for announcements). The two names under the page are part of the story, not of the standard.

### 1-06-stopped-at-the-source
- Reader gets: a contract check runs on the pull request in the app, so the rename stops before any data is sent and the bookings
  keep coming in.
- Caption: with a contract, the rename stops on friday, on tuan's own screen.
- People: tuan.
- Drawing: a pull request with the changed line, "contract check: failed", a merge button that is crossed out. Below,
  the wall with an open doorway: `amount_vnd` goes through, `price_vnd` stops in front of it. Behind it `raw_bookings` on
  Monday 5:00 with 48 to 50 ("49 and 50 came with their price"), the same load as on 1-02. Do not shut the door: it would
  say that all data stops.
- Bubble: tuan "an needs this column. i will ask first."
- Grey: "pull request: a change that waits for a yes".
- Source: datacontract-cli README (schema checks and a comparison of two versions, made to run in a CI/CD pipeline).
  The page names no tool: the paper alone stops nothing, the check does.

### 1-07-shape-or-content
- Reader gets: a contract check looks at the shape, the columns and types. A data test looks at the content, the rows.
- Caption: is the contract enough? what if a price is 0, or a booking comes twice?
- People: an.
- Drawing: one table with names and types in the header, rows 46, 47, 47 again, 48 with 0. The paper points at the
  header (right), the lens at the rows (two mistakes).
- Bubble: an "every column is right. two rows are wrong."
- Grey: "a contract can list rules for values too. a test still has to look at the rows."
- Sources: dbt model contracts page, "How are contracts different from tests?"; Open Data Contract Standard, data
  quality section, for the grey line.

### 1-08-dbt-has-both
- Reader gets: a dbt model contract stops the build when columns or types differ, and dbt data tests look at the rows
  after the build. The contract guards the tables that dbt builds, not the table of the app.
- Caption: dbt has both. but its contract only guards the tables that an builds. (dbt data tests can also run on the
  landed table, as on 1-02 and 1-03.)
- People: an.
- Drawing: a grid from the run above. Three steps down (model contract, build, data tests), two changes across (an
  renames it in the SQL, tuan renames it in the app).
- Bubble: an "the column was still there. only the two new prices were empty." (the other 48 rows keep their price)
- Grey: "dbt: a tool that builds tables from SQL. it calls each one a model.", "not_null: no empty price. unique: no id
  twice.", "run on 50 bookings, with a made-up rename"
- Sources: the run above; dbt model contracts page (contracts do not apply to sources); dbt data tests page (tests do).

### 1-09-the-price
- Reader gets: a contract costs a talk and slower changes (first add the new column, later remove the old one: a
  parallel change), so two people in one room may not need one.
- Caption: a contract has a price. one step becomes four.
- People: tuan and an, in one room.
- Drawing: four steps with the columns of the table: ask an, add `price_vnd`, an moves over, remove `amount_vnd`.
  Under each step the columns in the app and the column that an reads. Grey: "steps 2 to 4 are called a parallel change". Below,
  one room with both of them and the line "two people in one room may not need a contract".
- Bubbles: tuan "i want to rename a column. ok?" an "ok, i change my query now."
- Sources: Parallel Change (expand, migrate, contract); dbt model contracts page, considerations (governance too early
  makes maintenance grow).

### 1-10-which-one-when
- Reader gets: tests for your own tables, a contract with the people who send you data, and a contract of your own when
  others build on your table.
- Caption: put a contract where data changes hands. put tests where the rows are.
- People: an.
- Boxes: "tests" when one team builds the table and reads it. "a contract with the sender, then tests" when another team
  or company sends the data. "tests, and a contract for your readers" when customers or other teams use your table.
- Bubble: an "another company may not run my check. then i check the columns at my door."
- Source: dbt model contracts page, "Which models should have contracts?"

### 1-11-what-an-learned
- Reader gets: a contract check catches a renamed column or a wrong type before the data is sent, a test catches a zero price or
  a double row after it landed.
- Drawing: table "what goes wrong, caught first by, when". renamed column, wrong type: contract check, before it is sent. price of 0, booking twice: data test,
  after it landed. The table takes the place of the three takeaways.
- In one breath: a test finds bad rows after they landed. a contract is agreed before the data is sent, so a change of
  shape can stop in the app. contracts for what others send you, tests for what is inside.

## Sources

- [dbt model contracts](https://docs.getdbt.com/docs/mesh/govern/model-contracts)
- [dbt data tests](https://docs.getdbt.com/docs/build/data-tests)
- [dbt build](https://docs.getdbt.com/reference/commands/build)
- [dlt schema contract](https://dlthub.com/docs/general-usage/schema-contracts)
- [Open Data Contract Standard](https://bitol-io.github.io/open-data-contract-standard/latest/)
- [datacontract-cli](https://github.com/datacontract/datacontract-cli)
- [Parallel Change](https://martinfowler.com/bliki/ParallelChange.html)

Drawn elsewhere, not repeated here: the four built-in dbt tests (dbt 2-07), what a failed test stops (dbt 2-08), a frozen
schema in dlt (ingestion 4-06), a header check on a file (capstone 1-05), a lens over an empty table (capstone 3-02).
