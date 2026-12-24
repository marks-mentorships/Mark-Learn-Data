# Normal forms 1, 2, 3

Card text: Why one crowded sheet breaks when something changes, and how 1NF, 2NF and 3NF split it until every fact sits in one place. And when copies are fine.

Shared rules: `comics/BRIEF.md`. This file holds what is special to this comic.

## Story

hoa keeps homes, hosts and cities in one sheet. Three small changes break it. an and tuan split the sheet
in three steps, and the same three changes become easy. Then linh asks a question that needs three of the
tidy tables, so the last choice is: tidy in the app, copies in the warehouse.

People: hoa, marketing. an, analyst. tuan, engineer. linh, founder.

## Data

Source: `hosts.csv`, `listings.csv`, `listing_hosts.csv`, `cities.csv`, `bookings.csv` of `learn_data_modeling`,
checked on 2026-12-24 with DuckDB. The same four homes stand in the sheet on every page:

| listing_id | title | hosts | joined_on | city | region |
| --- | --- | --- | --- | --- | --- |
| 9 | Beach Cabin | Quang Bui 50, Hieu Ly 50 | 2019-09-14, 2019-09-30 | Da Nang | Central |
| 10 | Lantern House | Duc Mai 100 | 2019-10-08 | Hoi An | Central |
| 14 | Sunrise Suite | Quang Bui 50, Nga Ho 30, Duc Mai 20 | 2019-09-14, 2019-10-04, 2019-10-08 | Da Nang | Central |
| 24 | Blue Door | Quang Bui 100 | 2019-09-14 | Da Nang | Central |

- The files call their key `id` and the city `city_name`. The pages write `booking_id`, `listing_id`, `host_id`,
  `city_id` and `city`, so each name says what it is.
- Host ids: 4 Quang Bui, 8 Hieu Ly, 9 Nga Ho, 10 Duc Mai. City ids: 1 Hanoi, 2 Da Nang, 3 Hoi An.
- Quang Bui has homes 9, 14 and 24, no others. Duc Mai has homes 10 and 14, no others.
- 24 homes give 30 rows with one host per row: 24 different `listing_id`, 10 different `host_id`, 30 different pairs.
- Two homes are called Cozy Studio (6 in Hanoi, 12 in Ho Chi Minh City), so a title is not a key.
- 24 homes, 10 hosts, 6 cities.
- Finished stays (`checked_out`) by region: Central 524,550,000, North 287,300,000, South 156,250,000,
  Singapore 25,650,000. Together 993,750,000.
- Booking 44: listing 2, 1,500,000. Listing 2 is Lake View Studio, city 1, Hanoi, North.
- Made up, and the page says so: Quang Bui becomes Quang Van Bui, Lam Vo joins on 2020-07-01 as host 11
  with no home, homes 10 and 14 close.

The shares table holds `host_id`, never the name. With the name in it, Quang Bui would still stand in three rows.

## Sources

- Kent: William Kent, "A Simple Guide to Five Normal Forms in Relational Database Theory", 1983,
  https://www.bkent.net/Doc/simple5.htm
- Microsoft: "Database normalization description",
  https://learn.microsoft.com/en-us/troubleshoot/microsoft-365-apps/access/database-normalization-description
- Wikipedia, for "one value per field" and the names of the three anomalies:
  https://en.wikipedia.org/wiki/First_normal_form and https://en.wikipedia.org/wiki/Database_normalization
- Microsoft, for "denormalized":  https://learn.microsoft.com/en-us/power-bi/guidance/star-schema

Kent ties the rhyme to the second and third form and adds that the record must also be in first normal form.
So the rhyme is not one line for three forms: 1NF is the step before it.

## Pages

### 0-01-cover
- Reader gets: one crowded sheet becomes four small tables, and each fact is written once.
- Title "normal forms 1, 2, 3", one grey line "every fact in one place".
- Drawing: the sheet with its four rows on top, an arrow, four small tables with every row of these homes:
  listing_hosts, cities, listings, hosts.
  Quang Bui stands three times in the sheet and once in the tables (violet).

### 1-01-one-sheet
- Reader gets: one sheet with homes, hosts and cities together is easy to read, and it works until something changes.
- Caption: hoa keeps homes, hosts and cities in one sheet.
- People: hoa, marketing. an, analyst.
- Drawing: the four rows of the sheet, all six columns. Grey: the number after a host: their share of the money, in percent.
  4 of the 24 homes. the site calls a home a listing.
- hoa: "i see everything at once. why change it?" an: "it works, until something changes."
- Source: data. What the share means: `SPEC.md` of `learn_data_modeling` (a host's own share of the revenue).

### 1-02-three-ways-it-breaks
- Reader gets: when facts are copied or packed together, a change, a new row and a delete each go wrong: the update, insert and delete anomaly.
- Caption: what if three things change on one day?
- People: hoa.
- Drawing: three strips, a made-up day, and only the cells that matter. change: Quang Van Bui in homes 9 and 14, Quang Bui still in 24 (violet). add: Lam Vo without a
  home, NULL for listing_id and title. remove: homes 10 and 14 struck out, and Duc Mai's joining date with them.
- hoa: "the sheet has two names now. which one is right?"
- Source: Kent 3.1 and 3.2 (the four problems), Wikipedia for the names.

### 1-03-first-form
- Reader gets: first normal form (1NF) means one value per cell, so a home with three hosts becomes three rows.
- Caption: step one: only one value in each cell.
- People: tuan, engineer. an.
- Drawing: the packed cell of home 14, then three rows. Grey: 24 rows become 30.
- tuan: "good. now i can add up the shares." an: "but now Sunrise Suite is written three times."
- Source: Kent 2, Wikipedia First normal form.

### 1-04-a-key-of-two
- Reader gets: a key finds exactly one row, and here it takes two columns together, the home and the host: a composite key.
- Caption: home 14 has three rows. what finds just one of them?
- People: an.
- Drawing: a map with homes down the side and hosts along the edge, the shares in the squares, violet on 14 and 4.
  Below: how many of the 30 rows each choice can tell apart: listing_id 24 values, host_id 10 values, both 30.
- an: "home and host together: a composite key." Grey: hosts get a number too, because names can repeat:
  two homes are both called Cozy Studio.
- Source: data, Kent 3.1 (composite key).

### 1-05-second-form
- Reader gets: second normal form (2NF) means every column needs the whole key, so the title and the joining date move to tables of their own.
- Caption: step two: every column needs the whole key.
- People: tuan.
- Drawing: the columns of the wide table around the two key columns, share_pct tied to both key columns, title to listing_id only, host_name and
  joined_on to host_id only. Below, the three tables: listings, hosts, and listing_hosts with only the rows of home 14.
- tuan: "is your key only one column? then skip this step."
- Source: Kent 3.1 ("only relevant when the key is composite").

### 1-06-third-form
- Reader gets: third normal form (3NF) means no column hangs on another column that is not the key: the region follows the city, so cities get a table.
- Caption: step three: the region follows the city, not the home.
- People: hoa, an.
- Drawing: a chain: home 14 is in Da Nang, Da Nang is in Central. Below, listings with city_id and the table cities.
  Home 4, Quiet Attic, stands here for a city in another region.
  Grey: the region was written 24 times. now 6 times.
- hoa: "so the region is a fact about the city." an: "yes. the home only keeps a city_id."
- Source: Kent 3.2.

### 1-07-the-rhyme
- Reader gets: after 1NF, one line helps you remember 2NF and 3NF: every column tells about the key, the whole key, and nothing but the key.
- Caption: one line to remember it by.
- People: an, on the top step. hoa, on the first.
- Drawing: three stairs: 1NF one value per cell, 2NF the whole key, 3NF nothing but the key.
- Grey: a memory aid by William Kent, not the full definition. there are higher forms too. 3NF is enough for most apps.
- Source: Kent 3 and 4, Microsoft ("highest level necessary for most applications").

### 1-08-change-it-once
- Reader gets: with one fact in one place you change a name once, a host can exist without a home, and closing a home deletes no host.
- Caption: the same three changes, on the tidy tables.
- People: hoa.
- Drawing: the table hosts, large, with the old name struck out, Duc Mai still there, Lam Vo new. A tick and a note for each.
- hoa: "one row. now there is no second one to miss."
- Source: Kent 3.1, data.

### 1-09-the-price-of-tidy
- Reader gets: tidy tables have a price: to read revenue by region you join three tables.
- Caption: tidy has a price. linh asks for the revenue by region.
- People: linh, founder. an.
- Drawing: a path from side to side: bookings 44, listings 2, cities 1, then the answer with four regions.
- linh: "the region is not in the bookings?" an: "no. each time, it takes two joins."
- Source: Kent 1 and 3.1 (reading may need several records), data. No word about speed: nobody measured it here.

### 1-10-untidy-on-purpose
- Reader gets: keep the app in 3NF because it writes all day; in the warehouse a job writes and people read, so you usually copy the city back: denormalize.
- Caption: so when is a copy fine? look at who writes.
- People: tuan, an.
- Drawing: two databases side by side, a job between them. App: listings with city_id, cities. Warehouse: one table with
  title, city, region. Homes 4 and 23, both in Hanoi. Under each: take this when ...
- tuan: "is it always like this?" an: "usually. some warehouses stay tidy too."
- Source: Kent 1 (the rules assume frequent updates and make reading harder), Microsoft star schema (a snowflake dimension is a normalized set of tables), data.

### 1-11-what-an-learned
- Reader gets: three takeaways and one sentence for an interview about normal forms: 1NF, 2NF, 3NF, and when to denormalize.
- 1NF: one value in each cell. / 2NF and 3NF: every column needs the whole key, and hangs on nothing else. / tidy where people write. copies are fine where a job writes.
- in one breath: normal forms keep each fact in one place, so i change it once, and a warehouse often copies some back, so questions need fewer joins.
