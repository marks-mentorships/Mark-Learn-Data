# Star schema vs one big table

Card text: A star keeps each home once, one big table writes it on every booking. Build the star first, then make big tables from it for people who only read.

Course: `data-modeling`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

hoa (marketing) wants to filter bookings by city, but the sheet holds only ids, and hoa does not want to join. an (analyst)
draws a star, then writes everything on one row for hoa. The team tests the big table on five points: size, speed, a new
name, payments, and things that never happened. Size and speed do not decide. The last three show why the star stays the
source. an keeps the star and builds ready tables from it.

One picture comes back: small tables around the bookings (the star), and one very wide sheet that runs off the page.

| Page | Main shape | The question it leaves open |
| --- | --- | --- |
| 0-01 | a star above a sheet that runs off the page | join, or write it on every row? |
| 1-01 | a sheet with two empty columns | where is the city? |
| 1-02 | four tables with real rows | and without a join? |
| 1-03 | the wide sheet, and 400 cells of its city column | so many copies, is it huge? |
| 1-04 | two bars to scale | is it faster at least? |
| 1-05 | four bars, and a ruler of one second | then what decides? |
| 1-06 | one row, and 36 rows | can everything go in? |
| 1-07 | one booking on two rows, two sums | is anything missing? |
| 1-08 | 24 homes, two of them empty | which one do we keep? |
| 1-09 | the star feeds three tables | how do i decide? |
| 1-10 | two wide boxes with "take this when" | |
| 1-11 | a short list | |

## Data

From the CSV files of `learn_data_modeling`, checked with DuckDB on 2026-12-25. Booking 328 comes back on 1-01, 1-02, 1-03,
1-06 and 1-07: home 8 Train Street Flat, guest 48 Marcus Koh (Singapore), booked on friday 2020-05-22, 2,700,000, paid as
810,000 and 1,890,000. On that day home 8 was already an entire home (it was a private room before 2020-02-01), so the rows of
327 to 330 are right with the room type of today and of that day.

```sql
-- run in learn_data_modeling
CREATE TABLE obt AS
SELECT b.id AS booking_id, b.user_id, b.listing_id, b.created_at, b.nights, b.state, b.amount_vnd,
       l.title, l.room_type, c.city_name, u.full_name, u.country_code
FROM 'data/bookings.csv' b
LEFT JOIN 'data/listings.csv' l ON l.id = b.listing_id
LEFT JOIN 'data/cities.csv' c ON c.id = l.city_id
LEFT JOIN 'data/users.csv' u ON u.id = b.user_id;

FROM obt WHERE booking_id BETWEEN 327 AND 330;                        -- the rows on 1-01, 1-02, 1-03
SELECT count(*) FROM obt WHERE city_name = 'Hanoi';                   -- 114
SELECT count(*) FROM 'data/listings.csv' WHERE city_id = 1;           -- 7 homes in Hanoi
SELECT string_agg(CASE WHEN city_name = 'Hanoi' THEN '1' ELSE '0' END, '' ORDER BY booking_id) FROM obt;   -- the cells on 1-03
SELECT string_agg(booking_id, ',' ORDER BY booking_id) FROM obt WHERE listing_id = 8;                      -- 36 ids on 1-06

SELECT count(*), sum(amount_vnd) FROM 'data/bookings.csv';            -- 400, 1,306,100,000
SELECT sum(b.amount_vnd) FROM 'data/bookings.csv' b
LEFT JOIN 'data/payments.csv' p ON p.booking_id = b.id;               -- 1,947,850,000
SELECT n, count(*) FROM (SELECT b.id, count(p.id) AS n FROM 'data/bookings.csv' b
LEFT JOIN 'data/payments.csv' p ON p.booking_id = b.id GROUP BY 1) GROUP BY 1;   -- 0: 33, 1: 171, 2: 196
-- the 196 bookings with two payment rows (175 deposit and balance, 21 deposit and refund) cost 641,750,000, exactly the difference

SELECT l.id, count(b.id) FROM 'data/listings.csv' l
LEFT JOIN 'data/bookings.csv' b ON b.listing_id = l.id GROUP BY 1 ORDER BY 1;    -- the 24 counts on 1-08
SELECT count(DISTINCT listing_id) FROM obt;                           -- 22 (23 Hidden Alley and 24 Blue Door are missing)
SELECT strftime(created_at, '%Y-%m'), count(*) FROM obt GROUP BY 1 ORDER BY 1;   -- 65, 59, 54 on 1-09
```

- Count homes by `listing_id`, not by title: two homes are called Cozy Studio.
- 1,306,100,000 is the price of all 400 bookings, cancelled ones too. Do not call it revenue.
- The left join keeps the 33 bookings without a payment. The data modeling comic uses an inner join (563 rows), so 1-07 prints
  no row count.
- Made up, and the page says "what if": the new name Railway Flat (1-06).
- How the names were made, because the size depends on it: a home has a title from `listings.csv` plus its id ("Bamboo Villa 53401"),
  a guest has a name from `users.csv` plus the id ("Trang Phan 122178") and the email `user<id>@example.com`. In DuckDB:
  `l.id = hash(concat(h.id, 'home_name')) % 24 + 1` and `u.id = hash(concat(g.id, 'guest_name')) % 80 + 1`.
  The big table adds to each booking the title, room type, city, region and country of the home, the name, email and country of the guest, the month name and the weekday.
- Measured (`comics/BRIEF.md`, star-vs-one-big-table), 10 million made-up bookings, every home and guest with a name of its own:
  146 MB and 398 MB. Of the 398 MB, the bookings are 130, seven columns of words that repeat 28 (546 as plain text), home titles,
  guest names and emails 241 (567 as plain text). The rounded parts add up to 399, so the page says "about". 241 of the
  252 MB extra: more than nine tenths. The bars on 1-04 are to scale.
- Times: city and month 34 ms and 25 ms, guest country 34 ms and 12 ms. Both questions are on 1-05, because the second one is
  kinder to the big table. The ruler is to scale: 34 ms is 44 of 1,280 px.

## Sources

Opened on 2026-12-25.

- S1, Kimball: https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/star-schema-olap-cube/ .
  Dimensional models divide data into measurements and the "who, what, where, when, why, and how". In a relational database that is a star.
- S2, Kimball: the page `grain/` in the same folder. The grain is what a single fact table row represents. Different grains must not be mixed in one fact table.
- S3, Kimball: https://www.kimballgroup.com/2009/05/the-10-essential-rules-of-dimensional-modeling/ . Rule 4: all facts of one table have the same grain.
- S4, for the big table, Fivetran: https://www.fivetran.com/blog/star-schema-vs-obt . On average one big table was 25% to 50% faster on Redshift,
  Snowflake and BigQuery: nine of ten queries on one Redshift setup, more mixed on Snowflake. It is good for small teams and small projects. It took more disk space. The author
  builds something like a star first and joins it together for the end users.
- S5, for the big table, dbt: https://docs.getdbt.com/best-practices/how-we-structure/4-marts . Marts are "wide and denormalized",
  more normalized with a semantic layer.
- S6, for the star, Microsoft Power BI: https://learn.microsoft.com/en-us/power-bi/guidance/star-schema . Tables are either dimension or fact tables. Avoid
  mixing the two in one table.
- S7, BigQuery: https://cloud.google.com/bigquery/docs/best-practices-performance-nested . Denormalizing usually helps, but a
  star is already made for analytics, so the gain may be small.
- S8, dbt: https://docs.getdbt.com/docs/build/materializations . A table model is rebuilt on each run.

## Pages

The "Reader gets" sentence of each page is also in the header of its script.

### `0-01-cover`

- Reader gets: star schema vs one big table: keep each home once and join it when you ask, or write it on every booking.
- One line of text: "join when you ask, or write it on every row?"
- Drawing: a star of four tables. Below it a wide sheet that runs off the page, with Hanoi on every row. One person stands on it.
- Source: S1, S4.

### `1-01-no-joins-please`

- Reader gets: a table of bookings holds ids, not names. To filter by city or room type, somebody has to join it to the table of homes.
- Caption: "hoa looks for bookings in Hanoi. the sheet has only numbers."
- People: hoa, marketing. an, analyst.
- Drawing: a sheet with bookings 327 to 330. The columns city and room type are dashed and full of question marks.
- Bubbles: hoa "which city is listing 8 in?" an "that is in the table of homes. you need a join." hoa "no joins, please. i only want to filter."
- Grey: "listing: a home on the site. amount_vnd: the price, in vietnamese money. join: match the rows of two tables by an id."
- Source: data.

### `1-02-the-star`

- Reader gets: in a star schema a fact table (bookings) stands in the middle and dimension tables (home, guest, day) stand around it. Here every home has one row, and a join finds it by its id.
- Caption: "a star schema: bookings in the middle, home, guest and day around them."
- People: an.
- Drawing: fct_bookings with dim_listing above, dim_guest and dim_date below. The blue arrow follows listing 8.
- Bubble: an "home 8 has one row. i follow the 8, and i have the city."
- Grey: "dimension: who, what, when", "fact: what happened".
- Source: data, S1.

### `1-03-one-big-table`

- Reader gets: one big table (OBT) writes the home, the guest and the day on every booking. Nobody has to join, but "Hanoi" stands there 114 times.
- Caption: "one big table: every booking carries its home, its guest and its day."
- People: hoa.
- Drawing: obt_bookings runs off the page. Below it one cell per booking, 114 of 400 are violet.
- Bubble: hoa "i pick Hanoi in the filter. no join. thank you!"
- Below the cells: "Hanoi, 114 times", "in the star: 7 times. Hanoi has 7 homes.".
- Grey: "obt: one big table", "and on it goes: country, weekday, month, nights, price".
- Source: data, S4.

### `1-04-is-it-huge`

- Reader gets: the big table is 2.7 times bigger. A column store packs words that repeat, such as city and room type, to almost nothing (compression). Names and emails rarely repeat, and they are nine tenths of the extra size.
- Caption: "tuan worries about all those copies. is the big table huge?"
- People: tuan, engineer.
- Drawing: two bars to scale, 146 MB and 398 MB. Next to the second: "2.7 times as big". Two boxes open the parts that are new in the big table: "words that repeat" and "many different words".
- Bubble: tuan "our database is a column store: it packs each column on its own. cities take almost no space. names take a lot."
- Grey: "measured on one laptop, 10 million made-up bookings. every home and every guest got a name of its own."
- Source: measured.

### `1-05-is-it-faster`

- Reader gets: the big table is faster because it needs no join. At ten million rows the star took 34 thousandths of a second (ms), so at this size speed does not decide.
- Caption: "so is the big table faster? yes. but look at the clock."
- People: linh, founder. an.
- Drawing: four bars in ms, and a ruler of one second that holds all four at its left end.
- Bubbles: linh "i pressed enter. both were there at once." an "at our size, speed does not decide."
- Grey: "ms: a thousandth of a second. measured on one laptop, 10 million made-up bookings."
- Source: measured. S4 and S7 for other sizes: the big table is usually faster, and at a large size the gap can be seconds. So the page says "at our size".

### `1-06-a-new-name`

- Reader gets: when a home gets a new name, the star changes one row. In the big table 36 bookings carry the old name, so many teams do not repair it: they build it again from the star.
- Caption: "what if Train Street Flat gets a new name?"
- People: an, tuan.
- Drawing: one row of dim_listing with the new name. Below it the 36 bookings of home 8, each with its real id.
- Bubble: tuan "i do not repair 36 rows. every night i build this table again, from the star."
- Source: data, S8.

### `1-07-two-kinds-of-rows`

- Reader gets: grain is what one row means. Put bookings and payments into one table, and a booking with two payment rows counts its price twice (a fan-out). The star keeps one fact table per grain.
- Caption: "then hoa wants the payments in the same table, too."
- People: an.
- Drawing: booking 328 on two rows. Two bars to scale: 1,306,100,000 and 1,947,850,000 VND. "196 bookings have two payment rows, so their price counts twice." Below, fct_payments and fct_bookings.
- Grey: "one booking, two rows", "deposit: the first part of the price. balance: the rest."
- Bubble: an "one table, one grain. grain: what one row stands for."
- Source: data, S2, S3.

### `1-08-not-in-there`

- Reader gets: a big table of bookings knows only homes with a booking: 22. The dimension table of the star has all 24, because it does not wait for something to happen.
- Caption: "linh asks one easy question: how many homes do we have?"
- People: hoa, an, linh.
- Drawing: 24 boxes, one per home, with the number of bookings. 23 and 24 are dashed and have 0.
- Bubbles: hoa "22, says my big table." an "24, says the star." linh "so i would miss two homes?"
- Source: data.

### `1-09-both`

- Reader gets: many teams do not choose: they do both. The star is the source, and a ready-made table (a data mart), wide or summed up, is the last step for one group of readers.
- Caption: "so an keeps the star, and builds a ready table for each reader."
- People: an, hoa, bao (sales), linh.
- Drawing: the star, and three tables made from it: one row per booking, per home, per month. The table per home starts from
  dim_listing (homes 4, 9 and 17).
- Bubble: an "a mistake? i fix it in the star."
- Grey: "built again every night", and "this is the big table" under the table of hoa.
- Source: data, S4, S5, S8.

### `1-10-which-one-when`

- Reader gets: start with a star when people ask many questions about more than one kind of row. Add one big table from it for a group that only filters and adds up, or when joins get too slow.
- Caption: "many questions, or one group with one kind of question?"
- People: an.
- Drawing: two wide boxes, star and one big table. An arrow between them: "built from the star".
- Bubble: an "a small team with one kind of row? the big table alone can be enough."
- Source: S4, S5, S6.

### `1-11-what-an-learned`

- Reader gets: a star schema keeps facts and dimensions in separate tables, one big table joins them in advance. Build the star first, and make big tables from it.
- Takeaways: "the star keeps each home once. a join finds it when you ask." "the big table writes it on every row. no join, but more space."
  "one table, one kind of row. mix two, and money can count twice."
- In one breath: "a star schema keeps facts and dimensions in separate tables, one big table joins them in advance, so i build the star first and make big tables from it for readers."
- People: an.
- Source: S1, S2, S4.
