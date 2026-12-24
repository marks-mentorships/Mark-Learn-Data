// size: 2480x3508
// out: cheatsheets/capstone/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the commands and patterns of the course on one page, in course order.
csSheet({title:'Capstone',slug:'capstone',sub:'Python 3.12, DuckDB, dbt, Airflow 3, Streamlit. run in stack/ unless a box says otherwise.',boxes:[
  {title:'start and look around',items:[
    ['uv sync && uv run capstone-learn','start the course, in learn_capstone/'],
    ['uv run python source_api/server.py','start the booking API in its own tab'],
    ['curl "http://127.0.0.1:8765/health"','is the API up?'],
    ['uv run python tools/query.py try.sql','run a .sql file, read-only'],
  ]},
  {title:'load files into raw',items:[
    [['read_csv(?, delim = ?, header = true,','         all_varchar = true)'],'read every column as text'],
    ['create or replace table raw.listings as','(then a select) a reload replaces, not adds'],
    ['begin   commit   rollback','all the loads take effect, or none','apart'],
    ['uv run python -m pipeline.load_snapshots','load the three files'],
  ]},
  {title:'get bookings from the API',items:[
    [['uv run python -m pipeline.steps \\','  ingest --day 2020-01-08'],'load one day (API running)'],
    ['response.raise_for_status()','turn a 4xx or 5xx answer into an error'],
    [['while page is not None:','    ...','    page = body["next_page"]'],'read every page, not only page 1'],
    [['insert into b values (?, ?, ?)','on conflict (booking_id) do update set','  status = excluded.status,','  updated_at = excluded.updated_at','where excluded.updated_at >= b.updated_at'],'upsert: an older row never wins'],
  ]},
  {title:'dbt, in stack/transform',items:[
    ['uv run dbt build --select +stg_bookings','this model and all before it'],
    ['uv run dbt build','build and test (dbt run tests nothing)'],
    [["{{ source('raw', 'bookings') }}","{{ ref('stg_bookings') }}"],'read a raw table, read another model','apart'],
    ['cast(amount as decimal(12, 2))','money is decimal, never double'],
  ]},
  {title:'one trusted number',items:[
    [["case when status = 'paid'","     then amount else 0 end as revenue"],'write the rule once'],
    ['count(*), count(distinct booking_id)','unequal? a join doubled your bookings'],
    [['from analytics.dim_dates as d','left join analytics.fct_bookings as f','  on f.paid_date = d.date_day'],'keep days with no sales'],
    ['data_tests: [unique, not_null]','give every key both, in a .yml file'],
  ]},
  {title:'run it every day',items:[
    [['uv run python -m pipeline.run_daily \\','  --day 2020-01-08'],'ingest, load, build. needs the API'],
    [['uv run python -m pipeline.backfill \\','  --from 2020-01-01 --to 2020-01-07'],'many days, oldest first. needs the API'],
    [['CronDataIntervalTimetable(','  "0 1 * * *", timezone="UTC")'],'{{ ds }} is the day that just ended'],
    ['ingest >> load >> transform','a failed task stops the ones after it'],
    [['export \\','  AIRFLOW__CORE__DAGS_FOLDER="$PWD/dags"','uv run airflow db migrate','uv run airflow dags test \\','  homestay_daily 2020-01-09'],'run the DAG once, now (API running)'],
  ]},
  {title:'show, test and ship',items:[
    ['uv run streamlit run dashboard/app.py','dashboard on http://localhost:8501'],
    [['cp -R ~/learn_capstone/stack \\','  ~/homestay-stack'],'copy out. the target must not exist yet'],
    [['cd ~/homestay-stack && git init -b main','git add .','git commit -m "Homestay analytics stack"'],'make it your own repo'],
    [['uv venv --python 3.12','uv pip install -r requirements.txt'],'in a fresh clone: install'],
    ['uv run ruff check . && uv run pytest','lint and test, as CI does'],
    [['gh repo create homestay-stack \\','  --public --source . --push'],'in ~/homestay-stack. public: all can see'],
  ]},
]});
