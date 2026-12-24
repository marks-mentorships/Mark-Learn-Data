// size: 2480x3508
// out: cheatsheets/data-modeling/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the modeling patterns of the course on one page, in course order.
csSheet({title:'Data modeling',slug:'data-modeling',sub:'SQL for DuckDB 2.0. app.* = raw tables, fct_ = facts, dim_ = dimensions.',boxes:[
  {title:'grain: what is one row?',items:[
    ['DESCRIBE app.bookings;','list the columns of a table'],
    ['CREATE OR REPLACE TABLE t AS SELECT ...','build a table; overwrites the old one'],
    [['SELECT booking_id, count(*)','FROM fct_bookings','GROUP BY booking_id','HAVING count(*) > 1;'],'test a grain: 0 rows means it holds'],
    ['count(DISTINCT (listing_id, host_id))','count pairs; compare with count(*)'],
    [['SELECT b.id, count(p.id) AS payments','FROM app.bookings b','LEFT JOIN app.payments p','  ON p.booking_id = b.id GROUP BY b.id;'],'0 if unpaid; count(*) would say 1'],
    ['unnest(range(nights))','one row per night: 0, 1, 2 ...'],
  ]},
  {title:'star schema',items:[
    [['FROM fct_bookings f','JOIN dim_listing l USING (listing_id)','GROUP BY l.country_name'],'measures from the fact, words from dim'],
    [['SELECT count(*), sum(f.amount_vnd)','FROM fct_bookings f','JOIN dim_listing l USING (listing_id);'],'rows and total must not change'],
  ]},
  {title:'keys and dates',items:[
    ['row_number() OVER (ORDER BY email)','make a surrogate key'],
    ["UNION ALL SELECT -1, NULL, 'Unknown'",'add an unknown member row'],
    ['coalesce(g.guest_key, -1)','no match? use the unknown key'],
    ["strftime(d, '%Y%m%d')::INTEGER",'date key such as 20200104'],
    [["generate_series(DATE '2020-01-01',","  DATE '2020-01-31', INTERVAL 1 DAY)"],'every day, end included (range: not)'],
    ['year(d)  monthname(d)  dayname(d)','parts of a date for dim_date','apart'],
    ['isodow(d) IN (6, 7)','is it Saturday or Sunday?'],
    [['JOIN dim_date AS booked','  ON booked.date_key = f.booked_date_key'],'one date table, one alias per role'],
  ]},
  {title:'fan-out and safe totals',items:[
    [['WITH paid AS (','  SELECT booking_id, sum(amount_vnd) AS vnd','  FROM app.payments GROUP BY booking_id)'],'add up first, then join: no double count'],
    ['sum(amount_vnd) / nullif(sum(nights), 0)','true rate (not an average of rates)'],
  ]},
  {title:'changing dimensions and history',items:[
    [['UPDATE dim_room SET price_vnd = n.price_vnd','FROM new_rooms n','WHERE n.room_id = dim_room.room_id;'],'type 1: overwrites, the old value is lost'],
    [["lead(changed_on, 1, DATE '9999-12-31')",'  OVER (PARTITION BY listing_id','        ORDER BY changed_on) AS valid_to'],'type 2: end = next start'],
    [['JOIN dim_listing_history h','  ON h.listing_id = b.listing_id',
      '  AND b.created_at::DATE >= h.valid_from',
      '  AND b.created_at::DATE <  h.valid_to'],'the version valid on the booking day'],
    [['UPDATE price_history AS h',
      "SET valid_to = DATE '2020-07-01',",
      '  is_current = false FROM incoming i',
      'WHERE i.listing_id = h.listing_id',
      '  AND h.is_current',
      '  AND i.nightly_price_vnd IS DISTINCT',
      '      FROM h.nightly_price_vnd;'],'daily load 1: close changed rows (NULL safe)'],
    [['WHERE NOT EXISTS (SELECT 1',
      '  FROM price_history h',
      '  WHERE h.listing_id = i.listing_id',
      '    AND h.is_current)'],'load 2: insert only these from incoming i'],
  ]},
  {title:'facts, shared dimensions, bridges',items:[
    ['FROM months m CROSS JOIN dim_listing l','snapshot: a row even when nothing happened'],
    [['min(happened_at)',"  FILTER (WHERE event = 'booked')::DATE"],'one column per step of a process'],
    ['FROM b FULL JOIN t USING (city_name)','two facts: group each, then join'],
    [['WHERE EXISTS (SELECT 1','  FROM app.listing_amenities x','  WHERE x.listing_id = h.listing_id','    AND x.amenity_id IN (2, 4))'],'has kitchen or parking? no repeated rows'],
    ['sum(f.amount_vnd * x.weight)','split money; weights add up to 1'],
  ]},
]});
