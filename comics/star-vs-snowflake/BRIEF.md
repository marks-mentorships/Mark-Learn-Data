# Star vs snowflake schema

Card text: A star keeps everything about a home in one flat table, a snowflake splits it into three. Start with a star, and split only with a reason.

Course: `data-modeling`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

linh (founder) wants revenue by country. tuan (engineer) draws a snowflake, an (analyst) draws a star. Both
answers are right, so the comic looks for a real difference: space, reading, changes, and a target per city.
The first three favour the star. The last one is a good reason to split. Page 1-10 decides.

One picture comes back on almost every page: how many steps it takes from a booking to the country.

- The star is one house with everything on its wall: home, city, region, country. One step.
- The snowflake is a house, then a city (a skyline), then a country (a flag). Three steps.

Only the home is split in this comic. Guests and days stay one table each in both plans. "Country" always
means the country of the home, never the country of the guest.

| Page | Main shape | The question it leaves open |
| --- | --- | --- |
| 0-01 | a star and a snowflake, one above the other | how many steps to the country? |
| 1-01 | two sketches on paper, three people | is snowflake not a product? |
| 1-02 | two warehouses with both shapes inside | so what is the star? |
| 1-03 | one big house with one row on its wall | and the other plan? |
| 1-04 | stairs: house, city, country | do they give the same number? |
| 1-05 | two queries, one answer, nobody | then the copies are a waste? |
| 1-06 | a column turns into short numbers, two bars | is it only about space? |
| 1-07 | two field lists | what if a name changes? |
| 1-08 | one sign or three signs | is a split ever worth it? |
| 1-09 | one target, seven houses or one city | how do i decide? |
| 1-10 | two wide boxes with "take this when" | |
| 1-11 | a short list | |

## Data

From `bookings.csv`, `listings.csv`, `cities.csv` and `countries.csv`, checked with DuckDB on 2026-12-24.

- Booking 42: listing 8, checked_out, 3,000,000. Listing 8: Train Street Flat, city 1. City 1: Hanoi, North,
  VN. VN: Vietnam. Booking 44 and listing 2 are not used: the data modeling comic flattens that home.
- Finished stays (`checked_out`) by country of the home: Vietnam 968,100,000, Singapore 25,650,000. The two
  queries on 1-05 were run as printed, on both sets of tables.
- Homes 1 to 8 are in Hanoi, Hanoi, Da Lat, Hanoi, Hoi An, Hanoi, Hoi An, Hanoi.
- Da Lat has three homes: 3 Garden House, 11 Pine Hill Lodge, 20 Flower Valley Home. Region: Central.
- Hanoi has seven homes: 1, 2, 4, 6, 8, 18, 23.
- Made up, and the pages say so: Da Lat moves to the South (1-08). A target of 60,000,000 for Hanoi in
  2020-07 (1-09). Joined to the flat table by city it gives 7 rows and 420,000,000, joined to one row per city
  1 row and 60,000,000.
- Measured (`comics/BRIEF.md`): 1 million made-up homes. The three text columns are 22 MB as plain text and
  1.6 MB stored. The split saves less than a tenth of the table. The file of the star has one word list per
  row group for `city`, `region` and `country` (`pragma_storage_info`).

## Sources

Opened on 2026-12-24.

- S1, Kimball design tip 105 (2008):
  https://www.kimballgroup.com/2008/09/design-tip-105-snowflakes-outriggers-and-bridges/ . Snowflaking moves the
  repeated attributes into separate tables, in third normal form. Kimball advises one flat dimension table:
  the split tables confuse people, cost joins and load work, and the space they save is negligible.
- S2, Kimball: https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/snowflake-dimension/ .
  A flat dimension holds exactly the same information as a snowflaked one.
- S3, Microsoft Fabric: https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-dimension-tables .
  Dimension tables should almost always be denormalized. Think about a snowflake dimension when the dimension is
  extremely large, when facts have a higher grain (such as targets), or when history is kept at a higher level.
  Give readers a flat result with a view that joins the tables.
- S4, Microsoft Power BI: https://learn.microsoft.com/en-us/power-bi/guidance/star-schema . With a snowflake the
  field list shows more tables, which is harder for the people who build reports.
- S5, DuckDB: https://duckdb.org/2022/10/28/lightweight-compression.html . Dictionary encoding: the words go in a
  list, the column keeps small numbers.
- S6, Wikipedia: https://en.wikipedia.org/wiki/Snowflake_Inc. . Founded in 2012. S1 already says "snowflake
  schema" in 2008.
- S7, Snowflake: https://docs.snowflake.com/en/user-guide/views-semantic/overview . For semantic views: "We
  recommend starting with a simple star schema."
- S8, Wikipedia: https://en.wikipedia.org/wiki/Snowflake_schema . The diagram looks like a snowflake.

## Pages

The "Reader gets" sentence of each page is in the header of its script. Below are the parts to check.

### `0-01-cover`

- Reader gets: a star schema and a snowflake schema hold the same bookings. In the star the country is one step away, in the snowflake it is three.
- One line of text: "same bookings. how many steps to the country?"
- Drawing: a star with one house at its right tip (home, city, country in one box). A six-armed snowflake whose left
  arm carries three boxes: home, city, country. Nobody.
- Source: S1, S8.

### `1-01-two-sketches`

- Reader gets: a schema is the plan of your tables. A star schema and a snowflake schema put the same facts in the middle and differ in how they describe a home.
- Caption: "linh wants revenue by country. tuan and an draw two plans."
- People: tuan, engineer. linh, founder. an, analyst.
- Drawing: two sheets of paper, "snowflake schema" and "star schema". Both have bookings with guests and days. Below it three small tables, or one house.
- Bubbles: tuan "three small tables." linh "which one do we build?" an "one wide table."
- Source: S1.

### `1-02-not-the-product`

- Reader gets: a snowflake schema is a shape of tables, not the product Snowflake. You can build a star or a snowflake in almost any warehouse.
- Caption: "linh hears “snowflake” and thinks of the product. it is only the same word."
- People: linh.
- Drawing: two cylinders, "Snowflake" and "any other". Both hold a star and a snowflake.
- Bubble: linh "so i can build a star in Snowflake, or a snowflake somewhere else."
- Grey: "the shape already had this name in 2008. the company started in 2012."
- Source: S1 (the tip of 2008), S6 (2012), S7.

### `1-03-the-star`

- Reader gets: in a star schema every dimension is one flat table. The home carries its city, region and country on its own row, so one join is enough.
- Caption: "the star: one row about the home already knows the country."
- People: an.
- Drawing: the row of booking 42 in fct_bookings, one arrow, and a big house with the row of listing 8 on its wall.
- Bubble: an "one step, and i know the country."
- Grey: "a listing is a home on the site. dim: a dimension, it describes the home."
- Source: data, S1.

### `1-04-the-snowflake`

- Reader gets: a snowflake schema normalizes a dimension, up to third normal form (3NF). The home points to a city, the city points to a country, and that takes three joins.
- Caption: "the snowflake: the home points to a city, the city to a country."
- People: tuan.
- Drawing: stairs from fct_bookings down to dim_listing, dim_city and dim_country, with the joins numbered 1 to 3.
- Bubble: tuan "i write Hanoi only once."
- Grey: "normalized: city and country move out". Not "every name once": Central still stands in three
  rows of dim_city.
- Source: data, S1 (third normal form).

### `1-05-same-answer`

- Reader gets: revenue by country of the home takes one join in the star and three joins in the snowflake. The numbers are the same.
- Caption: "the same question runs on both plans."
- Drawing: both queries in full, one house or a house, a city and a flag beside them, and one result below. Nobody.
- Grey: "revenue: finished stays, by the country of the home, in VND".
- Source: the two queries, S2.

### `1-06-but-it-repeats`

- Reader gets: the star repeats "Hanoi, North, Vietnam" on every Hanoi home. But a column store keeps each word once per block of rows (dictionary encoding), so splitting the table saves little.
- Caption: "the star writes the same words again and again. is that a waste of space?"
- People: tuan.
- Drawing: homes 1 to 6 with their city, the same column as numbers, and its word list. Two bars to scale: 22 MB
  as plain text, 1.6 MB in the column store.
- Bubble: tuan "the column store already did my trick. my split saves less than a tenth of the table."
- Grey: what a column store is, and "measured on one laptop, 1 million made-up homes".
- The numbers in the drawing are an example of dictionary codes, not the codes of a real file.
- Source: measured, S5, S1 ("the savings are negligible").

### `1-07-for-the-reader`

- Reader gets: in the star every fact about the home is a column of one table. In the snowflake the reader must know the path from home to city to country.
- Caption: "bao builds a report and looks for “country”."
- People: bao, sales.
- Drawing: the field list of a report tool for both plans. One open table, or three with two arrows.
- Bubble: bao "on the left i open one table. on the right i must know the way."
- Source: S2, S4.

### `1-08-when-a-region-changes`

- Reader gets: when a region changes, one row changes in the snowflake and one row per home in the star. A nightly job usually writes the star again, so nobody edits the copies by hand.
- Caption: "what if linh moves Da Lat from Central to South?"
- People: tuan, inside the drawing. an.
- Drawing: one city with a new sign, and three houses with a new sign. The nightly job points to the three houses.
- Bubble: an "it usually writes the whole table again. i change nothing by hand."
- Source: data. The change is made up.

### `1-09-a-good-reason`

- Reader gets: a target per city has a higher grain than a table with one row per home. It needs a table with one row per city, so here the split earns its place.
- Caption: "then linh sets a target per city. what can it join to?"
- People: linh.
- Drawing: one target for Hanoi. On the left it meets seven homes and becomes 420,000,000, on the right one city.
- Bubble: linh "i set it for the city, not for each home. so the city needs its own row."
- Source: S3, and the join in the data section.

### `1-10-which-one-when`

- Reader gets: start with a star. Split only when something needs its own level, or when a dimension is huge. Then give readers one flat view.
- Caption: "start with the star. split only when you have a reason."
- People: an.
- Drawing: two wide boxes.
  - star: "people and dashboards read the tables. that is most of the time."
  - snowflake: "a target or a history is kept per city, not per home. or the table is so huge that space matters more
    than speed." Below it the three tables become one dashed house: "and give readers one flat view".
- Bubble: an "either way, readers see one table for the home."
- Source: S1, S3.

### `1-11-what-an-learned`

- Reader gets: a star keeps each dimension in one flat table, a snowflake normalizes it into several. Start with a star and split only with a reason.
- Takeaways: "both hold the same bookings. count the steps to the country." "a split saves little space, and many
  questions need more joins." "split when the city needs a row of its own, like for a target."
- in one breath: "a star schema keeps each dimension in one flat table, a snowflake schema splits it into several, so
  start with a star and split only with a reason."
