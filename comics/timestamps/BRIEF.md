# Timestamps and time zones

Card text: A timestamp is a moment or a clock on a wall, and its type tells you which. Store the moment, remember the place, and decide whose day you count.

Course: `sql`. Shared rules: `comics/BRIEF.md`. This file holds the story, the data and the sources.

## Story

linh (founder) is in New York and an (analyst) is in Hanoi. The same dashboard gives them two totals for one
day. The comic follows booking 44 to find out why: one moment, three clocks, one number, and the ways to write it
down. Then it asks what a column type keeps, and whose day a report counts. Page 1-10 decides, and both
see the same total.

Two pictures come back on many pages, from `comics/timestamps/kit.js`. A blue pin on a line is a moment. A clock on
a nail is what a wall said. The pin is the one blue accent of a page, so a page has at most one. Hanoi and New
York are 12 hours apart in winter, so their clock hands look the same: every clock has its time and date in
digits, and a sun or a moon.

| Page | Main shape | People | The question it leaves open |
| --- | --- | --- | --- |
| 0-01 | a pin with three tags, and one tag on a nail | an | why is one of the four not on the pin? |
| 1-01 | two screens side by side | linh, an | who is right? |
| 1-02 | a line, a pin, three big clocks | tuan | what does the computer keep? |
| 1-03 | 50 years as a line, a counter with ten digits below it | tuan, on the line | is it always seconds? |
| 1-04 | a grid of two by two years | an | how do people write it? |
| 1-05 | two sums on paper that end on one pin | hoa, an | and if the offset is missing? |
| 1-06 | a clock on a nail, three possible pins, a door sign | an | which type keeps what? |
| 1-07 | one pin, two types, four answers | linh, an | what are they called in other tools? |
| 1-08 | one wide table and a small test | nobody | everybody uses UTC now. are we done? |
| 1-09 | two day strips, 7 hours apart | hoa, an | how do i decide? |
| 1-10 | three cards with "take this when" | linh | |
| 1-11 | a short list | an | |

## Data

`created_at` in `bookings.csv` has no zone. The comic reads it as Hanoi time, which is an assumption: pages 1-01 and
1-02 say "what if" and "made in Hanoi". Checked
with DuckDB 2.0.1 on 2026-12-25, with the `icu` extension loaded.

```sql
-- all bookings from 2 to 6 january: 43 (user 12, listing 8, 09:12, 3,000,000) and 44 (user 5, listing 2, 10:30, 1,500,000)
SELECT id, user_id, listing_id, created_at, state, amount_vnd FROM 'data/bookings.csv'
WHERE created_at::DATE BETWEEN '2020-01-02' AND '2020-01-06';

-- Hanoi: 2 bookings, 4,500,000 on the 4th. UTC: the same. New York: 2 bookings, 4,500,000 on the 3rd, none on the 4th
WITH t AS (SELECT id, amount_vnd, created_at AT TIME ZONE 'Asia/Ho_Chi_Minh' AS moment FROM 'data/bookings.csv')
SELECT zone, (moment AT TIME ZONE zone)::DATE AS day, count(*), sum(amount_vnd)
FROM t, (VALUES ('Asia/Ho_Chi_Minh'), ('UTC'), ('America/New_York')) v(zone)
GROUP BY ALL HAVING day BETWEEN '2020-01-02' AND '2020-01-05';

-- 1578108600, and true
SELECT epoch(TIMESTAMPTZ '2020-01-04 10:30+07'), TIMESTAMPTZ '2020-01-04 10:30+07' = TIMESTAMPTZ '2020-01-04 03:30Z';
-- booking 44 on three clocks: 2020-01-04 10:30 Hanoi, 2020-01-04 03:30 UTC, 2020-01-03 22:30 New York

-- 13 digits read as seconds: 51978-04-09. 10 digits read as milliseconds: 1970-01-19
SELECT to_timestamp(1578108600000), make_timestamp(1578108600::BIGINT * 1000);

-- 10:30 on a wall in Hanoi, in UTC and in New York: 03:30, 10:30 and 15:30 UTC
SELECT timezone('UTC', timezone(zone, TIMESTAMP '2020-01-04 10:30'))
FROM (VALUES ('Asia/Ho_Chi_Minh'), ('UTC'), ('America/New_York')) v(zone);

-- Bangkok and Jakarta are +07 too: both give 03:30
-- New York: 10:30 is 15:30 UTC on 4 january (-05) and 14:30 UTC on 4 july (-04)

-- the booking at night: 2020-01-03 19:30 UTC. In Hanoi the date is the 4th, in UTC the 3rd
SELECT TIMESTAMP '2020-01-04 02:30' AT TIME ZONE 'Asia/Ho_Chi_Minh' AT TIME ZONE 'UTC';

-- the real bookings run from 7 to 22 o'clock, so none of the 400 has another day in UTC than in Hanoi
SELECT min(hour(created_at)), max(hour(created_at)) FROM 'data/bookings.csv';
```

- Made up: that linh is in New York (1-01), the file in milliseconds (1-04), the door sign (1-06), the booking at 02:30
  (1-09). It has no id and no price. The pages say "what if" or "made-up".
- 4 january 2020 is a saturday, 3 january a friday.
- 1970 to 2020 is 50 years. Epoch time leaves out leap seconds, so it is not an exact count of seconds. The page
  does not say so: it changes nothing for a data team.
- 10 digits are seconds and 13 are milliseconds for all dates from september 2001 to november 2286.

## Sources

Opened on 2026-12-25.

- S1, Snowflake: https://docs.snowflake.com/en/sql-reference/data-types-datetime . NTZ stores "wallclock" time and is what
  `TIMESTAMP` means by default. LTZ stores UTC and works in the time zone of the session. TZ stores UTC with an
  offset, "not the actual time zone". `TIMESTAMP WITH TIME ZONE` is another name for TZ.
- S2, Postgres: https://www.postgresql.org/docs/current/datatype-datetime.html . `timestamptz` is stored as UTC and shown in
  the zone of the session. "The originally stated or assumed time zone is not retained". Time zones around the world
  are "prone to arbitrary changes".
- S3, BigQuery: https://cloud.google.com/bigquery/docs/reference/standard-sql/data-types . `TIMESTAMP` is an absolute point in
  time and does not store a zone. `DATETIME` is a date and time as they appear on a watch. BigQuery shows a `TIMESTAMP` in
  UTC unless told otherwise, so the table says "a moment" and not "LTZ".
- S4, Databricks: https://docs.databricks.com/aws/en/sql/language-manual/data-types/timestamp-type and `timestamp-ntz-type` next
  to it. `TIMESTAMP` is an absolute point in time, stored in UTC and shown in the zone of the session.
  `TIMESTAMP_NTZ` works without any time zone.
- S5, POSIX: https://pubs.opengroup.org/onlinepubs/9799919799/basedefs/V1_chap04.html , 4.19 Seconds Since the Epoch.
- S6, RFC 3339: https://www.rfc-editor.org/rfc/rfc3339.txt . `Z` is an offset of 00:00. The UTC time of a future local time
  can depend on what politicians decide.
- S7, IANA: https://data.iana.org/time-zones/theory.html . Zones have names of the form area/city. `zone.tab`
  (https://data.iana.org/time-zones/data/zone.tab) has one name for Vietnam, `Asia/Ho_Chi_Minh`. Before 1975 the north had other
  clocks (`Asia/Bangkok` in `zone1970.tab`), so page 1-10 says "Vietnam time" and not "the zone of Hanoi".

The comic does not contradict capstone 2-05. There every time is known to be in UTC, so a plain timestamp is safe.
Page 1-06 says the same: a bare time works when somebody wrote down which clock it was.
The capstone counts its days in UTC, this comic counts them in Hanoi. Both follow the same rule: choose one time zone for the
report. The bug in the capstone is that the setting of a laptop chooses the day. The grey note on 1-09 says so to the reader.

## Pages

### `0-01-cover`

- Reader gets: one booking, four ways to write its time: epoch, UTC, with an offset (TZ), or a bare clock time (NTZ). Three name the moment, the fourth does not.
- One line of text: "one booking. four ways to write its time."
- Drawing: a line with a blue pin. On its string hang `1578108600`, `2020-01-04 03:30Z` and `2020-01-04 10:30+07`. A
  clock on a nail stands apart with `2020-01-04 10:30`, in violet. an looks at it.
- Source: the queries above.

### `1-01-two-totals`

- Reader gets: one dashboard can show two totals for one day, because it cuts the day in the time zone of whoever looks. an sees 4,500,000 VND for 4 january, linh sees 0.
- Caption: "what if linh is in New York, and opens the same dashboard as an in Hanoi?"
- People: linh, founder; an, analyst.
- Drawing: two browser windows, "booked per day, VND". Time zone New York: 3 jan 4,500,000 and 4 jan 0. Time zone
  Hanoi: 3 jan 0 and 4 jan 4,500,000. Between them and the people: "the same two bookings, 43 and 44, made in Hanoi".
- Bubbles: linh "nothing on the 4th?" an "but i see 4,500,000."
- Source: the second query.

### `1-02-one-moment-three-clocks`

- Reader gets: one moment has many clock times. 10:30 in Hanoi is 03:30 in UTC, the reference clock, and 22:30 the evening before in New York.
- Caption: "what if booking 44 was made in Hanoi? one moment, read by three clocks."
- People: tuan, engineer.
- Drawing: a line with the pin "booking 44". Three clocks hang from it: New York (moon, fri 3 jan 22:30), UTC (moon,
  sat 4 jan 03:30, "the reference clock") and Hanoi (sun, sat 4 jan 10:30). A dashed line between the first two: midnight.
- Bubble: tuan "Hanoi and New York: the same hands, but 12 hours apart."
- Source: the queries above.

### `1-03-epoch`

- Reader gets: epoch time, or Unix time, counts the seconds since 1 january 1970, 00:00 UTC. booking 44 is 1578108600, one number for everybody.
- Caption: "a computer needs no clock on a wall. it counts seconds."
- People: tuan.
- Drawing: a line from 1970 to 2020 with a tick every ten years, 0 at the start and the pin at the end. tuan stands
  on it. Below it a counter with the digits 1578108600, "epoch time: seconds since 1 january 1970, 00:00 UTC".
- Bubble: tuan "no zone. no day. one number for everybody."
- Source: S5.

### `1-04-seconds-or-milliseconds`

- Reader gets: some systems count seconds, others milliseconds. read 1578108600000 as seconds and booking 44 lands in the year 51978. read 1578108600 as milliseconds and it is 1970.
- Caption: "but what if one file counts milliseconds, thousandths of a second?"
- People: an.
- Drawing: a grid. Rows: 1578108600 (10 digits), 1578108600000 (13 digits). Columns: read as seconds, read as
  milliseconds. Cells: 2020, 1970, 51978, 2020, with the full date below. Ticks and crosses.
- Bubble: an "the year 51978? now i count the digits first." Grey: "for dates around today: 10 digits are seconds, 13 digits are milliseconds."
- Source: the query above.

### `1-05-utc-and-offset`

- Reader gets: UTC is the clock everybody agrees on, and an offset says how far a local clock is from it. 10:30+07 and 03:30Z are the same moment.
- Caption: "people want a date. so write the offset: how far the clock is from UTC."
- People: hoa, marketing; an.
- Drawing: two sums on paper. 4 jan 10:30 +07, take 7 hours away. 3 jan 22:30 -05, add 5 hours. Both give 4 jan
  03:30 Z, and both point at one pin. "Z means +00: the clock is UTC".
- Bubbles: hoa "a plus, and you take 7 away?" an "+07 is ahead of UTC. so i go back 7 hours."
- Source: S6.

### `1-06-ntz`

- Reader gets: NTZ (no time zone) keeps only what the clock on the wall said, so nobody can say which moment it was. That is right for "check-in from 14:00".
- Caption: "now the offset is missing. which moment was 10:30?"
- People: an.
- Drawing: a clock on a nail, `2020-01-04 10:30`, "NTZ: no time zone",
  "a column type: it keeps only what the clock said". Below it a UTC line with three dashed pins: 03:30 if the wall is in
  Hanoi, 10:30 if it is in UTC, 15:30 if it is in New York. Below right a door with a made-up sign
  "check-in from 14:00", and "at the door, the clock on the wall is enough".
- Bubble: an "nobody can say, unless somebody wrote down which clock it was."
- Source: S1, S3 and the query above.

### `1-07-ltz-and-tz`

- Reader gets: LTZ (local time zone) keeps the moment and shows it in the time zone of whoever asks. TZ keeps the moment and its offset, such as +07. but +07 is not a place.
- Caption: "LTZ answers on your clock. TZ answers on the clock it came from."
- People: linh, an.
- Drawing: one pin, 03:30 UTC. Two boxes, "local time zone" and "with time zone": LTZ keeps the moment, TZ keeps the moment and +07. Under each box what an
  sees (Hanoi) and what linh sees (New York). LTZ: 4 jan 10:30 and 3 jan 22:30. TZ: 4 jan 10:30 +07 twice.
  A strip: "New York moves its clocks: -05 in winter, -04 in summer."
- Bubbles: linh "so +07 means Hanoi?" an "or Bangkok, or Jakarta. +07 is not a place."
- Source: S1 and the queries above.

### `1-08-same-word-other-meaning`

- Reader gets: plain TIMESTAMP is a wall clock in Postgres and a moment in BigQuery. in Postgres, timestamptz means "with time zone", but it does not keep the zone.
- Caption: "the names do not help. ask what the type keeps."
- People: nobody.
- Drawing: a table. Columns: database, a wall clock, a moment, moment + offset. Snowflake: TIMESTAMP_NTZ, TIMESTAMP_LTZ, TIMESTAMP_TZ.
  Postgres: timestamp, timestamptz, none. BigQuery: DATETIME, TIMESTAMP, none. Databricks: TIMESTAMP_NTZ, TIMESTAMP,
  none. Below, "two databases, the same words": `10:30+07` goes into "timestamp with time zone". Snowflake (TIMESTAMP_TZ) keeps 03:30Z and +07, Postgres
  (timestamptz) keeps 03:30Z, and its +07 is struck out.
- Source: S1 to S4.

### `1-09-whose-day`

- Reader gets: a date needs a place too. 02:30 on the 4th in Hanoi is still the 3rd in UTC, so convert to the business time zone first, then take the date.
- Caption: "now every dashboard counts days in UTC. what if a guest in Hanoi books at 02:30?"
- People: hoa, an.
- Drawing: two strips of days, one above the other. The Hanoi days start 7 hours before the UTC days. The pin goes
  through both, "a guest books, 02:30 on the 4th": 4 january above, 3 january, 19:30 below. The first 7 hours of the Hanoi day are violet.
  1 hour is 34 px, so the 5th starts on the Hanoi strip and not yet on the UTC strip.
- Bubbles: hoa "i count the 4th. where is this guest?" an "convert to Hanoi first, then take the date."
- Grey: "some teams use UTC days. fine too, if every report does the same."
- Source: the query above.

### `1-10-which-one-when`

- Reader gets: something happened: store the moment, and the place next to it. a plan on a wall clock: NTZ and the name of the zone. a daily report: one business time zone, converted once, for all reports.
- Caption: "did it happen, is it planned, or do you count it per day?"
- People: linh.
- Drawing: three cards. A pin: "a moment (LTZ or TZ)", with the zone name in a column next to it. A clock on a nail with
  "14:00, Vietnam time: `Asia/Ho_Chi_Minh`": "a wall clock (NTZ) and a zone". A day strip "4 january" "in Hanoi":
  "one business time zone", "convert the moment once, for all reports, then take the date".
- Bubble: linh "now an and i both see 4,500,000 on the 4th."
- Source: S1, S2, S6, S7.

### `1-11-what-an-learned`

- Reader gets: a timestamp is either a moment or a clock on a wall. Store the moment, remember the place, and decide whose day you count.
- Takeaways: "a moment is one point in time. a clock only reads it." "read what the type keeps, not what it is called."
  "a day needs a place. choose one time zone for the report."
- In one breath: the card text.
