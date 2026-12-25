# Bronze, silver, gold

Card text: Two sets of names for one idea: keep it raw, clean it once, shape it for the people who ask. One messy row climbs three shelves and shows where staging belongs.

Course: `dbt`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

linh (founder) asks for one number: what did Da Nang earn in March, after ads? an (analyst) finds four
tables with almost the same name, and no name says what is inside. tuan (engineer) proposes shelves. The
ad costs come from a sheet that hoa (marketing) typed by hand, so the comic follows its worst row up the shelves.
On the top shelf linh gets the number. Then the comic compares the two sets of names and decides how many shelves
a team needs.

One picture comes back on most pages: a rack with three shelves. Bronze is at the bottom, gold at the top, and ad 7
climbs from one to the next.

| Page | Main shape | The question it leaves open |
| --- | --- | --- |
| 0-01 | the rack with the row on every shelf | what happens on the way up? |
| 1-01 | a search window, three people | how should we sort our tables? |
| 1-02 | two sheets and one row, very large | where does this row go first? |
| 1-03 | the bottom shelf full, two empty shelves above | who cleans the row? |
| 1-04 | two lanes with a wall between them | the typo and the copy are still there. who fixes them? |
| 1-05 | two rows that become one, top to bottom | where is linh's number? |
| 1-06 | the table for linh on the top shelf | why does my dbt project use other names? |
| 1-07 | the rack with name plates on both sides | what do the names promise? |
| 1-08 | three tall cards | who uses which shelf? |
| 1-09 | the rack as a house, people on every floor | do we always need three? |
| 1-10 | three wide cards with "take this when" | |
| 1-11 | a short list | |

## Data

**hoa's sheet is made up** for this comic, and page 1-02 says so. hoa sent the same three rows in two files.

| ad_no | city | cost |
| --- | --- | --- |
| 5 | Hanoi | 6,000,000 |
| 6 | Hoi An | 3,000,000 |
| 7 | Da Nagn | 4,500,000 |

`march_ads.csv` was loaded on 2020-04-01 at 09:02, `march_ads_2.csv` at 09:07.

**The bookings are real rows** from `bookings.csv`. Checked with DuckDB 2.0.1 on 2026-12-24. Revenue is the money
of finished stays (`checked_out`), in the month of `check_in`. March 2020:

| city | finished stays | revenue | ads | left after ads |
| --- | --- | --- | --- | --- |
| Hoi An | 10 | 41,500,000 | 3,000,000 | 38,500,000 |
| Hanoi | 17 | 37,700,000 | 6,000,000 | 31,700,000 |
| Da Nang | 6 | 28,450,000 | 4,500,000 | 23,950,000 |

- Da Lat (27,200,000), Ho Chi Minh City (36,250,000) and Singapore (2,900,000) also had finished stays in March, but no
  ads in hoa's sheet. city_month leaves them out, and page 1-06 says "cities with ads".
- Da Nang also has one cancelled booking for March: 2,250,000. Revenue with cancelled stays is 30,700,000 (page 1-08).
- `'4,500,000'` cannot become a number as it is: `try_cast('4,500,000' AS BIGINT)` gives NULL.
- Ad 7 counted twice is 9,000,000.
- Booking 118 (page 1-04) is one of the six finished stays of Da Nang: check-in 2020-03-05, 11,700,000.
- City ids: Hanoi 1, Da Nang 2, Hoi An 3.
- Bronze has 6 rows, staging has 6 rows, silver has 3 rows.

Table rule 13 asks for commas in money. Pages 0-01, 1-04, 1-05 and 1-07 break it on purpose and draw the stored number
of staging and silver without commas (`4500000`), because the commas are what makes the cost a
text. On 1-04 a grey "text" or "number" stands with the column. Tables and sums that people read have commas.

The steps. This exact text ran on two such files next to `data/` of `learn_data_modeling`:

```sql
CREATE TABLE raw_ads (ad_no VARCHAR, city VARCHAR, cost VARCHAR, file VARCHAR, loaded_at TIMESTAMP);
INSERT INTO raw_ads SELECT *, 'march_ads.csv', TIMESTAMP '2020-04-01 09:02' FROM read_csv('march_ads.csv', all_varchar = true);
INSERT INTO raw_ads SELECT *, 'march_ads_2.csv', TIMESTAMP '2020-04-01 09:07' FROM read_csv('march_ads_2.csv', all_varchar = true);

CREATE VIEW stg_ads AS
SELECT ad_no::INTEGER AS ad_id, city AS city_name, replace(cost, ',', '')::BIGINT AS cost_vnd, file, loaded_at
FROM raw_ads;

CREATE TABLE city_fixes AS SELECT 'Da Nagn' AS wrong, 'Da Nang' AS good;
CREATE TABLE int_ads AS
SELECT a.ad_id, c.id AS city_id, c.city_name, a.cost_vnd
FROM stg_ads AS a
LEFT JOIN city_fixes AS f ON f.wrong = a.city_name
JOIN 'data/cities.csv' AS c ON c.city_name = coalesce(f.good, a.city_name)
QUALIFY row_number() OVER (PARTITION BY a.ad_id ORDER BY a.loaded_at DESC) = 1;

CREATE TABLE fct_bookings AS
SELECT b.id AS booking_id, l.city_id, b.check_in, b.state, b.amount_vnd
FROM 'data/bookings.csv' AS b
JOIN 'data/listings.csv' AS l ON l.id = b.listing_id;
CREATE TABLE fct_ads AS SELECT ad_id, city_id, DATE '2020-03-01' AS ad_month, cost_vnd FROM int_ads;
CREATE TABLE dim_city AS SELECT id AS city_id, city_name FROM 'data/cities.csv';

CREATE TABLE city_month AS
SELECT d.city_name, r.stays, r.revenue, a.ads, r.revenue - a.ads AS after_ads
FROM (SELECT city_id, ad_month, sum(cost_vnd) AS ads FROM fct_ads GROUP BY ALL) AS a
JOIN dim_city AS d ON d.city_id = a.city_id
JOIN (
    SELECT city_id, date_trunc('month', check_in) AS stay_month, count(*) AS stays, sum(amount_vnd) AS revenue
    FROM fct_bookings
    WHERE state = 'checked_out'
    GROUP BY ALL
) AS r ON r.city_id = a.city_id AND r.stay_month = a.ad_month;
```

## Sources

Opened on 2026-12-24.

- S1, Databricks: https://docs.databricks.com/aws/en/lakehouse/medallion . Bronze is raw, silver validated, gold
  enriched. Bronze keeps the original state, may add the file name, and is not for analysts. Fields are best kept
  as text. Silver: right types, no doubles, joins, always one table that is not aggregated, for analysts too. Gold: dimensional
  models and totals, for dashboards and decision makers. "a recommended best practice but not a requirement". Some
  customers create more than one gold layer.
- S2, Databricks: https://www.databricks.com/glossary/medallion-architecture . Bronze is "as-is" with the load time, so
  it can be processed again without the source. Silver is matched, merged and cleaned.
- S3, dbt: https://docs.getdbt.com/best-practices/how-we-structure/1-guide-overview . Three layers: staging,
  intermediate, marts. The example project has only staging and marts, on top of a raw schema.
- S4, dbt: https://docs.getdbt.com/best-practices/how-we-structure/2-staging . One staging model per source table. New
  names and types, as a rule no joins and no totals.
- S5, dbt: https://docs.getdbt.com/best-practices/how-we-structure/3-intermediate . Larger projects often add this
  layer. It joins, changes the grain, and keeps hard steps apart. It is not for end users.
- S6, dbt: https://docs.getdbt.com/best-practices/how-we-structure/4-marts . One table per business entity, for end users.
- S7, Microsoft: https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-load-tables . Here "staging
  tables" are a copy that resembles the source as closely as possible. This is current
  advice, so the word staging has two meanings today.
- S8, dbt: https://docs.getdbt.com/docs/build/sql-models . A model is a `select` statement in its own file. dbt builds it as a view, or
  as a table if you ask for one.

No source maps the two sets of names onto each other. The map on 1-07 is ours, and the page says "roughly".
S6 also says that totals per day or month are metrics, not pure marts. Many teams keep such a table on the top shelf, and S1
puts totals in gold, so city_month stands there.

## Pages

### `0-01-cover`

- Reader gets: bronze keeps a row as it came, silver cleans it, and gold turns it into a number people can use.
- One line of text: "one messy row climbs three shelves."
- Drawing: the rack. Bronze: two crooked cards "7, Da Nagn, 4,500,000". Silver: one straight card "7, Da Nang, 4500000".
  Gold: "Da Nang, 23,950,000 after ads". an stands next to it.
- Source: S1, the queries above.

### `1-01-which-table`

- Reader gets: table names like new, clean and final do not tell you what is inside. Layers give every table a known place.
- Caption: "linh asks: what did Da Nang earn in march, after ads?"
- People: linh, founder; an, analyst; tuan, engineer.
- Drawing: a search window with bookings, bookings_new, bookings_clean, bookings_final, and "?" for who made
  the last three. A made-up list, and the page says so.
- Bubbles: linh "one number, please." an "four tables. which one?" tuan "sort them on shelves."

### `1-02-one-messy-row`

- Reader gets: raw data is messy. This one row has a typo in the city, a number typed as text with commas, and a second copy.
- Caption: "the ad costs come from a sheet that hoa typed. follow ad 7."
- People: hoa, marketing.
- Drawing: two sheets, march_ads.csv and march_ads_2.csv. Below them ad 7 as one giant row, with three notes: "in both
  files: it comes twice", "a typo: it is Da Nang", "the commas make it text, not a number".
- Bubble: hoa "i sent it twice. just to be sure."
- Grey note: "a made-up sheet".
- Source: the queries above.

### `1-03-bronze-is-raw`

- Reader gets: bronze, or raw, keeps the data as it came, with the file name and the load time. Never edit it, so you can always build the rest again.
- Caption: "the bottom shelf is bronze: every row as it came, never edited."
- People: an.
- Drawing: the bottom shelf with raw_ads, six rows, and the added columns file and loaded_at. Above it two
  dashed, empty shelves and arrows that go up: "empty? build them again from below.".
- Bubble: an "my cleaning was wrong? raw is still here."
- Source: S1, S2.

### `1-04-staging`

- Reader gets: a staging model belongs to one source table. It gives new names and the right types, and as a rule it has no joins.
- Caption: "the middle shelf starts with staging: one small model per source table."
- People: tuan.
- Drawing: two lanes with a dashed wall, "no joins here". Raw stands below, staging above it. Left: raw_ads (ad_no, city, cost) to
  stg_ads (ad_id, city_name, cost_vnd), both with ad 7 twice. Right: raw_bookings (id, check_in) to stg_bookings
  (booking_id, check_in), booking 118. The cost goes from text to number, check_in from text to date.
- Bubble: tuan "the typo is still here. and ad 7 still comes twice."
- Grey note: "a model: one saved query, built into a table or a view".
- Source: S4, S8.

### `1-05-silver`

- Reader gets: silver is cleaned, deduplicated and matched across sources: one row per real thing, here one row per ad.
- Caption: "now the middle shelf is silver: fix it, match it, keep it once."
- People: hoa, an.
- Drawing: two cards of ad 7, three numbered steps (fix with the list city_fixes, match with the cities of the
  app, keep the newest by loaded_at), then one row (ad_id, city_id, city_name, cost_vnd), "int_ads: an intermediate model".
- Bubbles: hoa "and my two files?" an "one real ad, one row."
- Source: S1, S2, S5.

### `1-06-gold-is-marts`

- Reader gets: gold, or marts, holds facts, dimensions and totals, shaped for the people who ask.
- Caption: "the top shelf is gold. here is the table that linh asked for."
- People: linh.
- Drawing: the total table city_month, "march 2020, cities with ads" (city, revenue, ads, after ads). Below it fct_bookings, fct_ads and
  dim_city with an arrow into it, standing on the shelf.
- Bubble: linh "that is my number. one table is enough."
- Grey note: "in VND. revenue = finished stays, by month of check-in".
- Source: S1, S6, the queries above.

### `1-07-side-by-side`

- Reader gets: in the medallion architecture the layers are bronze, silver and gold. In dbt they are the raw tables, staging and intermediate, and marts. dbt staging is roughly silver, not bronze.
- Caption: "two sets of names for one rack. in dbt, staging is not bronze."
- People: tuan.
- Drawing: the rack with name plates on both sides, headed "medallion" and "dbt". On the dbt side, from the bottom up: raw
  tables, staging, intermediate, marts. A second plate "staging" next to bronze, crossed out.
- Bubble: tuan "some teams call the raw copy staging. so ask first."
- Grey note: "roughly. staging is the start of silver. this map is ours." (On 1-04 ad 7 is still in staging twice. The
  promise of 1-08, one row per thing, holds at the end of silver.)
- Source: S1, S3, S4, S7.

### `1-08-three-promises`

- Reader gets: bronze promises that nothing is lost, silver one row per thing with the right types, gold numbers that the business agreed on.
- Caption: "a name is a promise. what if it breaks?"
- People: nobody.
- Drawing: three tall cards with a medal, gold the tallest. Per card the promise and one broken example. Bronze: "someone
  fixed the typo by hand. what did hoa send? nobody can say." Silver: ad 7 twice, 9,000,000, "ad 7 is in twice, so the
  cost is wrong." Gold: hoa says 30,700,000, linh says 28,450,000, "both mean revenue, Da Nang, in march. hoa counts the
  cancelled stay too." The numbers come from the queries, the argument is made up ("what if").
- Source: S1, S2, the queries above.

### `1-09-who-reads-what`

- Reader gets: dashboards read gold, analysts also work in silver, and engineers look after bronze. Nobody puts a chart on bronze.
- Caption: "everyone has a shelf. and nobody puts a chart on bronze."
- People: linh and hoa on gold, an on silver, tuan on bronze.
- Drawing: the rack as a house. Gold: a dashboard with three bars. Silver: a query window. Bronze: a chart that is crossed out.
- Bubble: tuan "no. ad 7 would count twice."
- Source: S1.

### `1-10-how-many`

- Reader gets: three layers are a habit, not a law. A layer that only copies a table under a new name is one more thing to run. Use the names of your team's tool.
- Caption: "three is a habit, not a law. every shelf needs a job."
- People: tuan, an.
- Drawing: three cards with a rack of two, three and four shelves.
  - bronze, gold: take this when one small source is clean already, and few people ask.
  - bronze, silver, gold: take this when several sources meet, or the rows are messy. "start here".
  - four or more: take this when one step is too long to read, or some teams need their own gold.
- Bubbles: tuan "a shelf that only copies a table? leave it out." an "and use the names of your team's tool."
- Source: S1 (not a requirement, more than one gold layer), S3 (two model layers in the example), S5 (larger projects
  add a layer). The advice for two shelves is ours.

### `1-11-what-an-learned`

- Reader gets: keep the raw rows, clean them once in the middle, and let people read the top. Raw is bronze. In dbt, staging is not.
- Three takeaways: "keep the raw rows in bronze, and never edit them." "clean once, in silver: one row per real thing."
  "people read gold. and in dbt, staging is not bronze."
- In one breath: "bronze keeps the data as it came, silver cleans it into one row per thing, and gold shapes it for the people who ask."
