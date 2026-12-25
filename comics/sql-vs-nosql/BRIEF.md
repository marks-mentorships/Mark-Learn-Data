# SQL vs NoSQL

Card text: SQL keeps each fact once, in tables, and joins them when you ask. A document store keeps what one screen needs together, in one place.

Course: `sql`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

linh (founder) wants one screen for each booking. an (analyst) wants to split the booking into tables, tuan
(engineer) wants to keep it whole, as one document. Both plans show the same booking 44. Then three things
happen: a home gets a new name, linh asks a question nobody planned, and tuan makes a typing mistake in a new
field. The first two are easy in tables. The third is easy in documents, for better and for worse. Then the
comic opens the view: NoSQL is a family, the two sides overlap, and many apps use both. Page 1-10 decides.

One picture carries the comic: booking 44 as six small tables tied together, next to one sheet of paper with a
folded corner. The helpers `tab()`, `paper()`, `num()`, `can()`, `star()`, `tickAt()` and `crossAt()` are in `kit.js`.

| Page | Main shape | People | The question it leaves open |
| --- | --- | --- | --- |
| 0-01 | six tables and one sheet | an | which one? |
| 1-01 | one phone screen | linh, tuan, an | how do we keep the data? |
| 1-02 | six tables, five numbered lines | an | must it be put together each time? |
| 1-03 | one big sheet | tuan | so the document wins? |
| 1-04 | one row and 28 small sheets | tuan, an | and when linh asks something new? |
| 1-05 | the question on top, two answers below | linh | and when the data itself is new? |
| 1-06 | one sheet, three results | tuan | is NoSQL always documents? |
| 1-07 | four wide strips | nobody | is the border that clear? |
| 1-08 | two cylinders and a thin line | linh, tuan | can we have both? |
| 1-09 | two cylinders into a third | an | where do i start? |
| 1-10 | one wide card and four small ones | an | |
| 1-11 | a short list and a sheet | an | |

## Data

From the CSV files of `learn_data_modeling`, checked with DuckDB on 2026-12-25.

```sql
-- the screen of booking 44: 6 tables, 5 joins, 1 row
SELECT b.id, b.check_in, b.nights, b.amount_vnd, u.full_name, l.title, l.room_type, c.city_name, p.kind, r.rating
FROM bookings b
JOIN users u    ON u.id = b.user_id
JOIN listings l ON l.id = b.listing_id
JOIN cities c   ON c.id = l.city_id
JOIN payments p ON p.booking_id = b.id
JOIN reviews r  ON r.booking_id = b.id
WHERE b.id = 44;
-- 44, 2020-01-14, 1, 1500000, Jia Koh, Lake View Studio, entire home, Hanoi, full, 5

-- the 28 bookings of home 2
SELECT id FROM bookings WHERE listing_id = 2 ORDER BY id;
-- 2 3 5 14 23 25 44 89 91 104 128 193 229 233 243 280 284 289 294 317 332 334 342 351 368 376 382 387

-- what did guests from Singapore pay, per room type? 5 tables, 4 joins
SELECT l.room_type, sum(p.amount_vnd)
FROM payments p
JOIN bookings b  ON b.id = p.booking_id
JOIN users u     ON u.id = b.user_id
JOIN countries k ON k.country_code = u.country_code
JOIN listings l  ON l.id = b.listing_id
WHERE k.country_name = 'Singapore' GROUP BY 1;
-- entire home 115250000, private room 49700000, shared room 17550000 (refunds are negative rows)

SELECT event, happened_at FROM booking_events WHERE booking_id IN (44, 45) ORDER BY id;
-- 44: booked 01-04 10:30, confirmed 01-04 11:30, checked_in 01-14 17:47, checked_out 01-15 11:46
-- 45: booked 01-08 17:47, cancelled 01-09 07:47

SELECT DISTINCT user_id, listing_id FROM bookings WHERE user_id IN (1, 5, 12) AND listing_id IN (2, 20);
-- all six pairs: Trang Phan (1), Jia Koh (5) and Seoyeon Kim (12) booked homes 2 and 20 (Flower Valley Home)

SELECT a.amenity_name FROM listing_amenities la JOIN amenities a ON a.id = la.amenity_id WHERE la.listing_id = 2;
-- wifi, kitchen, pool, air conditioning
```

- One document per booking, in the shape that was measured (`comics/BRIEF.md`, "sql-vs-nosql"): the home with `id`,
  `title`, `room_type`, `city`; the guest with `id` and `name`, but **no country**; a list of payments; a review.
  Pages leave fields out and show `...`.
- Measured there with MongoDB and Postgres: 1 document against 6 tables; 28 documents against 1 row for the new name;
  an empty answer without an error; 376 documents get the country (400, minus 9 without a guest and 15 with an unknown
  guest); the texts `Document failed validation` and `column "has_pol" of relation "listings" does not exist`.
- The price of booking 44 (1,500,000) is not the nightly price of home 2 today (1,400,000). So no page shows
  `nightly_price_vnd`, and an says on 1-04 that a booking keeps the price of that day.
- Made up: the name Lake View Loft, home 25 "New House", the field `has_pool`, the field `floor`, the login on 1-07.
  Each page says "what if", "a new home" or "made-up". Home 2 does have a pool in `listing_amenities`.
- analytics-stack 1-07 calls guest 5 "mai". This comic follows the CSV: Jia Koh.

## Pages

### `0-01-cover`

- Reader gets: the same booking 44 as rows in six tables that are tied together, and as one sheet of paper that holds it all.
- One line of text: "one booking, kept in two ways."
- Drawing: six mini tables with five lines, one sheet, an thinks between them.
- Source: the first query.

### `1-01-one-screen`

- Reader gets: one booking on one screen: guest, home, city, price, payment and review. should the app keep it in one piece, or split it into tables?
- Caption: "linh wants one screen for each booking. how do we keep the data?"
- Drawing: a phone with booking 44.
- Bubbles: an "split it. one table for each kind of thing." tuan "keep it whole. one screen, one sheet."
- Source: the first query.

### `1-02-in-tables`

- Reader gets: a relational (SQL) database keeps each fact once, and gives each kind of thing its own table. the screen of booking 44 needs six tables, tied together by five joins.
- Caption: "an keeps each fact once, in six tables. five joins make the screen."
- Drawing: bookings in the middle, five tables around it, a number on each join. each line starts and ends at an id.
  payments shows no amount, so that 1,500,000 stands on the page once. "join: put rows together that share
  an id". "SQL: a language to ask tables questions". "all six together: a relational database". "a listing is a home".
- Bubble: an "six tables, one screen. put together each time."
- Source: the first query. Nobody measured a time, so the page does not call joins slow.

### `1-03-in-one-document`

- Reader gets: a document store, one kind of NoSQL, keeps the whole booking as one document in JSON: one read brings the whole screen.
- Caption: "tuan keeps the screen together, as one document."
- Grey line: "often written as JSON: each field has a name and a value".
- Drawing: the sheet with the JSON of booking 44. Each inner box names an's table in grey. "a document store is one
  kind of NoSQL (“not only SQL”)".
- Bubble: tuan "one document, one read. the screen is already put together."
- Source: S1, S2, S9, the measurement.

### `1-04-a-new-name`

- Reader gets: a new name for home 2 is one changed row in SQL. in a document store it is 28 changed documents, if the name was copied into each booking (denormalized).
- Caption: "what if Lake View Studio gets a new name?"
- Drawing: one row of listings with the old name struck out, and 28 small sheets with the ids of the real bookings: "28 documents
  change. each booking copied the name."
- Bubbles: tuan "i can keep only the home id. but then i need a join too." an "some copies must
  stay: a booking keeps the price of that day."
- Source: the second query, the measurement, S1 (a copy needs updates; some copies keep the value of that day), S3 (the join of a document store).

### `1-05-a-new-question`

- Reader gets: nobody planned this question. tables can be joined in a new way (ad hoc). documents are shaped for one screen, and these do not hold the guest’s country.
- Caption: "then linh asks something that nobody planned for."
- Drawing: linh and the question on top. Left five tables and the answer. Right the sheet without a country, and an
  empty answer. 376 of the 400 documents know their guest: 9 bookings have no guest, 15 name an unknown one,
  so the page says "24 have no known guest".
- Bubble: linh "what did guests from Singapore pay us, for each type of home?"
- Source: the third query, the measurement. MongoDB has a join too (S3), so the page says that the country is not
  inside, not that a document store cannot answer.

### `1-06-a-new-field`

- Reader gets: a document takes a new field at once, with its typing mistake too (flexible schema). a table wants the new column first, and refuses a name it does not know.
- Caption: "what if the app adds a new field, and somebody types it wrong?"
- Drawing: a sheet for home 25 with `has_pol`, an arrow "save it", three results: documents (saved: "a new field goes in
  at once. nobody checks the spelling."), documents with a rule (refused, "it breaks the rule"), a table
  (refused: "a relation is a table. add the new column first", with the `ALTER TABLE` line). The explanation of a schema below.
- Bubble: tuan "oh. i wanted to write has_pool."
- Source: S4, the measurement.

### `1-07-four-kinds`

- Reader gets: NoSQL is a family, not one thing: a document store, a key-value store, a wide-column store and a graph database keep data in four different shapes.
- Caption: "a document store is only one kind of NoSQL. there are three other common kinds."
- Drawing: four strips. A sheet; a key and its value; two bookings with different columns, one for each step; three guests and two homes.
  A wide-column store is not the column store of a warehouse (`app-db-vs-warehouse`). The two names
  sound alike and the advice is opposite, so a grey line says: "not the column store of a warehouse: here a row stays together".
  What each kind is good for waits until 1-10.
- Source: S5 (the four main types), the events and the pairs above.

### `1-08-the-line-is-thin`

- Reader gets: the line between SQL and NoSQL is thin: Postgres keeps JSON in a column, and MongoDB has transactions over several documents. "NoSQL has no transactions" is out of date.
- Caption: "the line between SQL and NoSQL is thin. each side can do a bit of the other."
- Drawing: Postgres ("a SQL database") with a sheet inside a table, MongoDB ("a document store") with a dashed box around the sheets of 1-04: "all 28 change,
  or none", "this is a transaction".
- Bubbles: linh "but NoSQL has no transactions, right?" tuan "that is out of date. but check the one you want to use."
- Source: S6, S7, S8. MongoDB says that such a transaction costs more than a change in one document.

### `1-09-both`

- Reader gets: many apps use both kinds (polyglot persistence). the warehouse works best with tables, so most documents are opened into rows and columns, on the way in or inside.
- Caption: "many apps use both. the warehouse turns most of it into tables."
- Drawing: bookings from SQL go in as they are, the list of amenities of home 2 becomes four rows of
  listing_amenities.
  "or load the JSON first, and open it inside."
- Bubble: an "now i can join them. SQL again."
- Source: S9, S10, the last query.

### `1-10-which-one-when`

- Reader gets: not sure? start with SQL tables. take a document store for things you read as a whole, key-value for one value by its key, wide-column for a flood of writes, a graph for links.
- Caption: "not sure? start with SQL."
- Drawing: one wide card and four small ones, each with a mini picture and "take this when".
- Bubble: an "our bookings go into tables. linh will have a new question soon."
- Source: S1, S5, S11 to S14. "Start with SQL" is the advice of this comic, not a quote.

### `1-11-what-an-learned`

- Reader gets: SQL keeps each fact once and joins it when you ask. a document store keeps what one screen needs together. tables for open questions, documents for the same read again and again.
- Drawing: three takeaways and "in one breath:" on a sheet.
- Source: the pages before.

## Sources

Opened on 2026-12-25.

- S1, MongoDB, data modeling: https://www.mongodb.com/docs/manual/data-modeling/best-practices/ and
  https://www.mongodb.com/docs/manual/data-modeling/ . "Data that's accessed together should be stored together."
  Duplicating data removes joins, and each copy has to be updated. Some copies keep the value of that time on purpose.
- S2, MongoDB, embedding: https://www.mongodb.com/docs/manual/data-modeling/embedding/ . Related data in one read.
- S3, MongoDB, `$lookup`: https://www.mongodb.com/docs/manual/reference/operator/aggregation/lookup/ . A left outer join.
- S4, MongoDB, schema validation: https://www.mongodb.com/docs/manual/core/schema-validation/ . By default documents do
  not need the same fields. Rules are optional.
- S5, MongoDB, NoSQL explained: https://www.mongodb.com/resources/basics/databases/nosql-explained . Four main types.
  Key-value for caching and sessions, wide-column rows with different columns, graph for connected data.
- S6, MongoDB, transactions: https://www.mongodb.com/docs/manual/core/transactions/ . Several documents, all or nothing.
- S7, Postgres, JSON types: https://www.postgresql.org/docs/current/datatype-json.html . JSON and tables can live together
  in one application.
- S8, DynamoDB, transactions: https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/transactions.html .
- S9, Wikipedia, NoSQL: https://en.wikipedia.org/wiki/NoSQL . "Not only SQL", and polyglot persistence.
- S10, Snowflake, semi-structured data: https://docs.snowflake.com/en/user-guide/querying-semistructured . FLATTEN opens a
  list into rows inside the warehouse.
- S11, AWS, document: https://aws.amazon.com/nosql/document/ . Catalogs and content, one document per thing.
- S12, AWS, key-value: https://aws.amazon.com/nosql/key-value/ . Sessions and caches.
- S13, Cassandra, data modeling: https://cassandra.apache.org/doc/latest/cassandra/developing/data-modeling/intro.html .
  Tables are built around known queries, there are no joins, and write throughput is high.
- S14, AWS, graph: https://aws.amazon.com/nosql/graph/ . Social networks, recommendations, fraud.

S1 to S5 and S11 to S14 are written by companies or projects that make such databases. The pages take no speed claim from them.
