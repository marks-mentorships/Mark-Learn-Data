# Correlation vs causation

Card text: Two numbers that move together do not say which one moves the other. Look for the third thing, and test on half when you can.

Course: `dashboards`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

bao (sales) sees that homes with more support tickets earn more money, and asks for more complaints. an (analyst)
looks for the hand that pulls both numbers: bookings. Then the same mistake comes back in three other forms: the
arrow points the other way (reviews and bookings), luck (dice), and a third thing that is in no table (a host who cares). The
last one has a price: linh (founder) wants to pay for photos for all 24 homes. Chance chooses 12 homes first. 1-10 decides.

One picture comes back: two boxes on strings, and the question whose hand pulls them. The hand, the boxes, the ruler
from -1 to 1, the house and the ticket are in `kit.js`.

| Page | Main shape | People | The question it leaves open |
| --- | --- | --- | --- |
| 0-01 | two boxes hang from a curtain | bao, no name | who pulls the strings? |
| 1-01 | a bar chart on a screen | bao, an | do we need more complaints? |
| 1-02 | 24 dots and a ruler | an | why do they move together? |
| 1-03 | one hand, two strings, a table | an | is bookings the whole story? |
| 1-04 | two homes with 21 bookings | an, bao | is it always a third thing? |
| 1-05 | two arrows and a line of dates | hoa, an | can it be nothing at all? |
| 1-06 | 100 dots on the ruler | tuan | and when the third thing is in no table? |
| 1-07 | a host with three strings | linh, an | how do we find out? |
| 1-08 | a hat and two halves | linh, an | and when we cannot choose? |
| 1-09 | dots before and after, two rows | an | how do i decide? |
| 1-10 | three boxes with "take this when" | linh | |
| 1-11 | a short list | an | |

## Data

The CSV files of `learn_data_modeling`, checked with DuckDB 2.0.1 on 2026-12-25. One rule for all pages:

- `bookings`: all 400 bookings of a home, in any state.
- `money`: `amount_vnd` of the finished stays (`checked_out`) of a home, 993,750,000 VND in total.
- `tickets`: rows of `tickets.csv` per home, 70 in total. A ticket belongs to a home, not to one booking.
- r is `corr()`, the Pearson correlation, over all 24 homes. Homes 23 and 24 have no booking, no ticket and no money.

| Fact | Value | Page |
| --- | --- | --- |
| No ticket: 3 homes | 3.67 million VND on average (printed: 4) | 1-01 |
| 1 to 3 tickets: 15 homes | 40.17 million (printed: 40) | 1-01 |
| 4 or more tickets: 6 homes | 63.37 million (printed: 63) | 1-01 |
| r of tickets and money | 0.389 (printed: 0.39) | 1-02, 1-04, 1-06 |
| r of bookings and tickets | 0.637 (printed: 0.64) | 1-03 |
| r of bookings and money | 0.680 (printed: 0.68) | 1-03 |
| The 12 homes with the most bookings (16 to 36) | 52 tickets, 4.3 per home, 63.05 million per home | 1-03 |
| The other 12 (0 to 15) | 18 tickets, 1.5 per home, 19.76 million per home (printed: 20) | 1-03 |
| Market Corner (13) | 21 bookings, 2 tickets, 55,000,000 | 1-04 |
| Balcony Room (19) | 21 bookings, 8 tickets, 49,900,000 | 1-04 |
| r of tickets and money, bookings held still (partial correlation) | -0.079 (printed: -0.08) | 1-04 |
| r of reviews and bookings | 0.944 (printed: 0.94) | 1-05 |
| Reviews written before the end of the stay | 0 of 181 | 1-05 |
| Sunrise Suite (14): bookings before its first review | 8, from 2019-12-23 (cancelled later) to 2020-02-26. First review 2020-02-27 | 1-05 |
| Train Street Flat (8), 60 days before and from 2020-02-01 | 8 and 14 bookings (1.75 times, printed: 1.8) | 1-09 |
| The 15 homes with bookings and no change in these 120 days | 47 and 88 bookings (1.87 times, printed: 1.9) | 1-09 |

Three more checks, not on a page:

- Reviews and money give r = 0.65. The page uses bookings: reviews and money both come from the number of guests, which
  is a third thing again (1-03), not the other direction.
- Four pairs of homes have the same number of bookings. Two of them differ in tickets: 13 and 19 (21 bookings), 6 and 22
  (9 bookings, 0 and 2 tickets, 11.0 and 5.4 million). Both times the home with more tickets earned less.
- "Tickets per booking" and money give r = -0.27 on the 22 homes with bookings. The comic does not print it: on the
  same 22 homes the plain r is 0.29, so -0.27 is as strong as the link it should remove. Canal House (3 tickets, 3
  bookings) pulls it too.

```sql
CREATE VIEW h AS
WITH b AS (
    SELECT listing_id, count(*) AS bookings, sum(amount_vnd) FILTER (state = 'checked_out') AS money
    FROM 'data/bookings.csv' GROUP BY 1
), t AS (
    SELECT listing_id, count(*) AS tickets FROM 'data/tickets.csv' GROUP BY 1
), r AS (
    SELECT listing_id, count(*) AS reviews
    FROM 'data/reviews.csv' AS r JOIN 'data/bookings.csv' AS b ON b.id = r.booking_id GROUP BY 1
)
SELECT l.id, l.title, coalesce(bookings, 0) AS bookings, coalesce(money, 0)::DOUBLE AS money,
    coalesce(tickets, 0) AS tickets, coalesce(reviews, 0) AS reviews
FROM 'data/listings.csv' AS l
LEFT JOIN b ON b.listing_id = l.id LEFT JOIN t ON t.listing_id = l.id LEFT JOIN r ON r.listing_id = l.id;

-- 1-01
SELECT CASE WHEN tickets >= 4 THEN '4 or more' WHEN tickets >= 1 THEN '1 to 3' ELSE 'none' END AS g, count(*), avg(money)
FROM h GROUP BY 1;

-- 1-02, 1-03, 1-05
SELECT corr(tickets, money), corr(bookings, tickets), corr(bookings, money), corr(reviews, bookings) FROM h;

-- 1-03: the 12 busiest homes have 16 or more bookings
SELECT bookings >= 16 AS busy, count(*), sum(tickets), avg(tickets), avg(money) FROM h GROUP BY 1;

-- 1-04: the partial correlation, bookings held still
SELECT (tm - bt * bm) / sqrt((1 - bt * bt) * (1 - bm * bm))
FROM (SELECT corr(tickets, money) AS tm, corr(bookings, tickets) AS bt, corr(bookings, money) AS bm FROM h);

-- 1-05
SELECT count(*) FROM 'data/reviews.csv' AS r JOIN 'data/bookings.csv' AS b ON b.id = r.booking_id
WHERE r.created_at < b.check_in + b.nights * INTERVAL 1 DAY;                                              -- 0
SELECT count(*) FROM 'data/bookings.csv' WHERE listing_id = 14 AND created_at < TIMESTAMP '2020-02-27 14:45';  -- 8

-- 1-09
WITH same AS (
    SELECT listing_id FROM 'data/listing_changes.csv' GROUP BY 1
    HAVING count(*) FILTER (changed_on BETWEEN DATE '2019-12-03' AND DATE '2020-03-31') = 0
)
SELECT listing_id = 8 AS home_8, count(DISTINCT listing_id),
    count(*) FILTER (created_at::DATE BETWEEN DATE '2019-12-03' AND DATE '2020-01-31') AS before,
    count(*) FILTER (created_at::DATE BETWEEN DATE '2020-02-01' AND DATE '2020-03-31') AS after
FROM 'data/bookings.csv' WHERE listing_id = 8 OR listing_id IN (FROM same) GROUP BY 1;
```

The dice (1-06) and the hat (1-08), in Python. `money` is the list of the 24 values above, in the order of the id:

```python
import random, statistics
R = random.Random(0)
columns = [[R.randint(1, 6) for _ in money] for _ in range(100)]
rs = [statistics.correlation(c, money) for c in columns]
sum(abs(r) >= 0.4 for r in rs)   # 7: -0.53, 0.40, 0.41, 0.41, 0.43, 0.44, 0.45
R = random.Random(0); homes = list(range(1, 25)); R.shuffle(homes)
sorted(homes[:12])   # 1, 3, 5, 7, 8, 11, 12, 15, 18, 21, 22, 23: 175 bookings. The other 12: 225
```

- Seed 0 is the first try. Over 2,000 seeds, 5 of the 100 columns reach 0.4 on average, and the strongest is 0.53
  (median), so this run is a usual one.
- Column 1 starts with 4, 4, 1, 3. These four dice are drawn on 1-06.
- With 240 homes (the 24 values ten times, seed 0), the strongest of 100 columns is 0.16.
- Over 5,000 draws, the two halves of 24 homes differ by 3 bookings per home (median). Seed 0 gives 14.6 and 18.8.

## Sources

- [Introductory Statistics 2e, 1.4](https://openstax.org/books/introductory-statistics-2e/pages/1-4-experimental-design-and-ethics),
  read: a lurking variable is an additional variable that can cloud a study. Random assignment spreads the lurking
  variables over the groups.
- [Introductory Statistics 2e, 12.3](https://openstax.org/books/introductory-statistics-2e/pages/12-3-the-regression-equation),
  read: r is always between -1 and 1, close to -1 or 1 is a stronger straight-line relationship. "correlation does not imply causation".
- [Correlation does not imply causation](https://en.wikipedia.org/wiki/Correlation_does_not_imply_causation), read:
  reverse causation, the third factor, both directions at once, chance.
- [Confounding](https://en.wikipedia.org/wiki/Confounding), read: a confounder is a third factor that influences both.
- [Multiple comparisons problem](https://en.wikipedia.org/wiki/Multiple_comparisons_problem), read: the more you look at,
  the more likely it is that one of them looks real by chance.
- [A/B testing](https://en.wikipedia.org/wiki/A/B_testing), read: a randomised experiment with two variants.
- [Causal Inference: The Mixtape, chapter 9](https://mixtape.scunning.com/09-difference_in_differences), read: compare the
  change of one group with the change of a comparison group. It holds only if both would have moved alike.

## Boundary

- Dashboards 2-05 says that the numbers show where, not why. Dashboards 2-06 is the guardrail. This comic is about
  the step after: how to find out why.
- Dashboards 1-09 compares two months of different length. Dashboards 4-10 compares tools. Neither is a test.

## Pages

### 0-01-cover

- Reader gets: two numbers that move together may hang on the same strings. Before you act, find out who pulls them.
- Caption: correlation vs causation
- Page: "tickets" and "money" hang on strings from a curtain with a question mark. bao looks up. One line: "who pulls the strings?"
- Source: none, a picture of the idea.

### 1-01-a-strange-chart

- Reader gets: homes with four or more support tickets earned 63 million VND on average, homes with one to three earned
  40 million. A chart can be right and still suggest a silly plan.
- Caption: we rent out 24 homes to guests. homes with more tickets earn more.
- Page: three bars on a screen: 4, 40 and 63 million VND, with 3, 15 and 6 homes. bao: "so we need more complaints?" an:
  "they go up together. let me find out why."
- Source: the first query.

### 1-02-correlation

- Reader gets: a correlation says that two numbers move together, causation that one of them moves the other. r says how
  closely, from -1 to 1, and it never says why.
- Caption: an draws one dot for each home. do tickets and money move together?
- Page: 24 dots, tickets across and money up. A ruler from -1 to 1 with three small pictures. Blue arrow: r = 0.39.
  an: "a bit, yes. but that does not say why." Correlation (r) is explained above the ruler, causation at the bottom.
- Source: the second query. OpenStax 12.3.

### 1-03-the-third-thing

- Reader gets: a third thing can move both numbers. More bookings bring more money and also more tickets. Its name is a confounder.
- Caption: one hand pulls both strings: the number of bookings.
- Page: the hand "bookings" holds tickets (r = 0.64) and money (r = 0.68). Table: 12 homes with 16 to 36 bookings, 4.3
  tickets and 63 million. 12 homes with 0 to 15 bookings, 1.5 tickets and 20 million. an:
  "more guests bring more money. and more of them need help."
- Source: the second and third query. Wikipedia, Confounding.

### 1-04-take-it-away

- Reader gets: compare homes with the same number of bookings, and the link between tickets and money is almost gone.
  This is called controlling for a variable.
- Caption: now hold that hand still. two homes, 21 bookings each.
- Page: Market Corner, 2 tickets, 55.0 million. Balcony Room, 8 tickets, 49.9 million. Under them, all 24 homes: r goes
  from 0.39 (homes as they are) to -0.08 (as if bookings were equal: the partial correlation). an: "close to 0. most of the link was bookings." bao: "so we do not need more complaints."
- Source: the table "Data" and the fourth query.

### 1-05-the-other-way-round

- Reader gets: the arrow can point the other way (reverse causation). Reviews may bring guests, but guests also write
  the reviews: Sunrise Suite had 8 bookings before its first one.
- Caption: homes with more reviews get more bookings. who pulls whom?
- Page: reviews and bookings with an arrow in each direction, r = 0.94. The dates of the 8 bookings, then the first review.
  hoa: "more reviews, more guests!" an: "here the bookings came first. later, both can be true."
- Source: the fifth query. Wikipedia for reverse causation.

### 1-06-by-luck

- Reader gets: look at enough columns, and some will match by luck. Of 100 columns of dice, 7 reach an r of 0.4 or more with
  the money of 24 homes, up or down. Tickets had 0.39 (multiple comparisons).
- Caption: can two columns match by pure luck? tuan, our engineer, rolls 100 columns of dice.
- Page: home, die, money for homes 1 to 4. The ruler with 100 dots, 7 of them black. Violet: "7 of 100 (black) reach 0.4 or -0.4 by luck alone". Blue arrow: tickets, 0.39.
  tuan: "and a die knows nothing about homes." Grey: 24 homes are few. with more homes, luck gets weaker.
- Source: the Python lines.

### 1-07-the-photo-question

- Reader gets: the third thing may be in no table. A host who cares adds photos and also answers fast, so photos and
  bookings go up together (omitted variable).
- Caption: what if more photos come with more bookings? linh wants photos for all homes.
- Page: a host on a small stage holds three strings: photos, fast answers, bookings. A dashed arrow with a question mark from photos to bookings.
  linh: "i will pay for photos of all 24 homes!" an: "maybe the host brings the guests.
  then you pay for nothing." Grey: a host rents out a home, and no table says who cares.
- Source: made up ("what if"). There are no photos in the files.

### 1-08-the-test

- Reader gets: in an A/B test chance decides who gets the change. It spreads the hosts who care over both halves, about
  evenly, so a big difference most likely comes from the photos (randomisation).
- Caption: cut the string. let chance choose 12 homes for photos.
- Page: scissors cut the string between a host who cares and the photos. Numbers in a hat, 12 of 24 are drawn: "so hosts who care land in both halves".
  A: photos, B: no photos yet. Before the test: 175 and 225 bookings. Under them: add photos, wait, then compare how much each half grew. linh: "so a difference comes
  from the photos?" an: "or from luck. 24 homes are few, so only a big difference counts."
- Source: the Python lines. OpenStax 1.4. Wikipedia, A/B testing. No result is printed, because nobody ran the test.

### 1-09-when-you-cannot-test

- Reader gets: when you cannot test, compare with a group that did not change (a comparison group), and say "we think",
  because the two groups can differ in other ways.
- Caption: one home got a new price, and more bookings. because of it?
- Page: Train Street Flat, 1 february 2020: from 600,000 to 700,000 VND a night, and from a private room to an entire home. 8 dots before and 14 after. The 15 homes without
  a change: 47 and 88. an: "the others grew about as much. we think the change did not do it." Beside the boxes: nobody can go back to that day
  and use the hat. Grey: one home proves little, and its room type changed too.
- Source: the last query and `listing_changes.csv`. The Mixtape for the comparison group.

### 1-10-which-one-when

- Reader gets: a cheap step that you can undo: a correlation is enough to try it. An expensive one: test first. No test
  possible: compare, and say "we think".
- Caption: what does it cost if we are wrong?
- Page: three boxes with a small drawing each. Try it, test first, compare (8 to 14 bookings, 47 to 88 bookings). linh: "photos for 24 homes cost a lot. so 12 homes first."
- Source: the pages before. The rule itself is the advice of this comic.

### 1-11-what-an-learned

- Reader gets: two numbers that move together do not say why. Look for the third thing, the other direction and luck, and test when a mistake is expensive.
- Page: three takeaways, and one sentence "in one breath".
