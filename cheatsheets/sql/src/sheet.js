// size: 2480x3508
// out: cheatsheets/sql/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the SQL of the course on one page, in course order.
csSheet({title:'SQL',slug:'sql',sub:'DuckDB 2.0.1 on your own computer. tables: a small homestay booking company.',boxes:[
  {title:'run it and pick rows',items:[
    ["duckdb homestay.duckdb -f data/load.sql","build the database. replaces its tables"],
    ["duckdb -readonly homestay.duckdb","open the shell. no query can change data"],
    [["duckdb -readonly homestay.duckdb \\","  -f exercises/stage1/pick_columns.sql"],"run the query in a file"],
    [".tables   .quit","in the shell: list tables, leave","apart"],
    [["SELECT title, price_per_night * 7","  AS week_price FROM listings;"],"compute a column and name it"],
    ["WHERE city_id IN (1, 2) AND is_active","both tests must be true. IN takes a list"],
    ["WHERE lower(title) LIKE '%lake%'","search text in any letter case"],
    [["ORDER BY price_per_night DESC, id","LIMIT 5;"],"top 5. id breaks ties"],
  ]},
  {title:'NULL and CASE',items:[
    ["WHERE email IS NULL","missing value. = NULL finds nothing"],
    [["WHERE home_city <> 'Hanoi'","   OR home_city IS NULL"],"<> alone drops the NULL rows"],
    ["COALESCE(email, phone, 'no contact')","the first value that is not NULL"],
    [["CASE WHEN rating IS NULL THEN 'none'","     WHEN rating >= 4 THEN 'high'","     ELSE 'low'","END AS label"],"first match wins. test NULL first"],
  ]},
  {title:'count and group',items:[
    [["COUNT(*), COUNT(rating),","COUNT(DISTINCT user_id)"],"rows, non-NULL values, different values"],
    ["ROUND(AVG(rating), 2)","average, NULLs skipped, 2 decimals"],
    [["SELECT status, COUNT(*) AS bookings","FROM bookings","GROUP BY status;"],"one result row per status"],
    ["HAVING COUNT(*) >= 9","filter groups. WHERE filters rows first"],
    [["SUM(CASE WHEN status = 'cancelled'","         THEN 1 ELSE 0 END)"],"count only some rows of each group"],
  ]},
  {title:'joins and CTEs',items:[
    [["FROM listings AS l","JOIN cities AS c ON c.id = l.city_id"],"keep only rows that match"],
    [["LEFT JOIN bookings AS b","  ON b.listing_id = l.id","WHERE b.id IS NULL"],"keep every listing, then find the unbooked"],
    [["ON b.listing_id = l.id","  AND b.status = 'completed'"],"LEFT JOIN: filter the right table in ON"],
    [["WHERE NOT EXISTS (SELECT 1 FROM users AS r","  WHERE r.referred_by = u.id)"],"users who referred nobody. safer than NOT IN"],
    [["WITH paid AS (","  SELECT booking_id, SUM(amount) AS paid","  FROM payments WHERE status = 'paid'","  GROUP BY booking_id)"],"CTE: paid money, one row per booking"],
    ["SELECT COUNT(*), COUNT(DISTINCT b.id)","after a join: differ = bookings repeat"],
  ]},
  {title:'dates',items:[
    [["WHERE created_at >= '2020-01-01'","  AND created_at <  '2020-02-01'"],"all of January, last day included"],
    ["check_out - check_in AS nights","date minus date = number of days"],
    [["CAST(date_trunc('month', created_at)","  AS DATE) AS month"],"first day of the month, for grouping"],
    [["FROM generate_series(DATE '2020-01-01',","  DATE '2020-01-31', INTERVAL 1 DAY)","  AS t(day)"],"calendar. LEFT JOIN bookings, then COUNT(b.id)"],
  ]},
  {title:'windows and query plans',items:[
    [["AVG(price_per_night)","  OVER (PARTITION BY city_id)"],"group average on every row, rows kept"],
    [["QUALIFY ROW_NUMBER() OVER (","  PARTITION BY city_id","  ORDER BY price_per_night DESC, id) <= 2"],"top 2 per city"],
    ["SUM(revenue) OVER (ORDER BY day)","running total"],
    ["LAG(bookings) OVER (ORDER BY month)","the value from the row before"],
    ["EXPLAIN ANALYZE SELECT ...","run it and show real row counts"],
  ]},
]});
