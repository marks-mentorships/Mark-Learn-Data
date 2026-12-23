// size: 2480x3508
// out: cheatsheets/ingestion/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the commands, SQL and Python of the ingestion course on one page, in course order.
csSheet({title:'Ingestion',slug:'ingestion',sub:'DuckDB 2.0.1, requests 2.34.2, dlt 1.33.0. source.* runs in the course folder, venv active.',boxes:[
  {title:'look at the source',items:[
    ['python -m source.api --day 2','start the API. or --flaky'],
    ['curl -i http://127.0.0.1:8765/health','show status, headers and body'],
    ['python -m source.warehouse "SHOW TABLES"','run SQL on your DuckDB file'],
  ]},
  {title:'load files',items:[
    [["FROM read_csv('data/files/listings.csv',","  delim=';', header=true, all_varchar=true)"],'read a CSV as text, unchanged'],
    [["TRY_CAST(replace(commission_pct, ',', '.')","  AS DECIMAL(5, 2))"],'NULL, not an error, if bad'],
    [["read_json('data/files/payments_*.jsonl',","  format='newline_delimited',","  filename=true)"],'many files, and which one'],
    [["method.type AS method_type,","paid_at AT TIME ZONE 'UTC' AS paid_at"],'nested field, and UTC time'],
  ]},
  {title:'call an API',items:[
    [['r = requests.get(url, params=p, timeout=10)','r.raise_for_status()'],'send, then stop on 4xx or 5xx'],
    ['{"Authorization": f"Bearer {key}"}','pass as headers=. key from os.environ'],
    [['if page >= body["total_pages"]: break','page += 1'],'numbered pages'],
    [['if body["next_cursor"] is None: break','params["cursor"] = body["next_cursor"]'],'follow a cursor'],
    ['os.replace(tmp, path)','write tmp first. overwrites path'],
  ]},
  {title:'retry',items:[
    ['status in {429, 500, 502, 503, 504}','worth a second try'],
    ['min(base * 2 ** (attempt - 1), cap)','wait longer. Retry-After wins'],
    [['retry = Retry(total=5, backoff_factor=0.5,','  status_forcelist=[429,500,502,503,504],','  allowed_methods=["GET"])','session.mount("http://",','  HTTPAdapter(max_retries=retry))'],'let requests retry. https:// too'],
  ]},
  {title:'load changes, and load twice safely',items:[
    [['INSERT OR REPLACE INTO _ingest_state','VALUES (?, ?)'],'save the watermark, replacing it'],
    ['moment - timedelta(hours=3)','look back to catch late rows'],
    [['QUALIFY row_number() OVER (PARTITION BY id','  ORDER BY updated_at DESC) = 1'],'keep the latest version'],
    [['MERGE INTO bookings AS t','USING new_bookings AS s ON t.id = s.id','WHEN MATCHED AND s.updated_at>=t.updated_at','  THEN UPDATE SET status = s.status,','    updated_at = s.updated_at','WHEN NOT MATCHED THEN','  INSERT (id, status, updated_at)','  VALUES (s.id, s.status, s.updated_at)'],'upsert, never with older rows'],
    [['BEGIN; DELETE FROM visits','  WHERE day = CAST(? AS DATE);','INSERT INTO visits VALUES (?, ?);','COMMIT;  -- on an error: ROLLBACK'],'reload one day: deletes it, adds it back'],
  ]},
  {title:'schema drift and checks',items:[
    [['ALTER TABLE raw_bookings','  ADD COLUMN "channel" VARCHAR'],'make room for a field'],
    ['coalesce(night_count, nights) AS nights','one column from two names'],
    [['SELECT count(*), count(DISTINCT id),','count(*) FILTER(WHERE listing_id IS NULL),','  max(updated_at) FROM bookings'],'check a load'],
  ]},
  {title:'the same with dlt',items:[
    [['p = dlt.pipeline(pipeline_name="demo",','  destination=dlt.destinations.duckdb(db),','  dataset_name="raw", pipelines_dir=d)'],'db = DuckDB file, d = work/pipelines'],
    [['p.run(rows, table_name="bookings",','  write_disposition="merge",','  primary_key="id")'],'upsert. "replace" overwrites'],
    ['dlt.sources.incremental("updated_at")','resource argument: dlt keeps the cursor'],
    ['schema_contract={"data_type": "freeze"}','stop if a type changes'],
    [['dlt pipeline --pipelines-dir \\','  work/pipelines demo abort-packages'],'deletes a stopped load'],
  ]},
]});
