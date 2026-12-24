// size: 2480x3508
// out: cheatsheets/python/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the Python patterns of the course on one page, in course order.
csSheet({title:'Python for data',slug:'python',sub:'Python 3.13, pandas 3.1, DuckDB 2.0, requests, pytest, uv. on Mac or WSL.',boxes:[
  {title:'run, values and functions',items:[
    ['source .venv/bin/activate','turn on the environment, then python file.py'],
    ['"  hoi an ".strip().title()','trim spaces, capitalize words: Hoi An'],
    ['f"{2550000:,}"   f"{0.256:.1%}"','gives 2,550,000 and 25.6%','apart'],
    ['ids[0]  ids[-1]  ids[-3:]  ids[:2]','first, last, last three, first two','apart'],
    ['booking.get("note", "none")','missing key gives "none", not a KeyError'],
    [['for b in bookings:','    n[b["city"]] = n.get(b["city"], 0) + 1'],'count per city (start: n = {})'],
    [['def stay_cost(price, nights, fee=150_000):','    return price * nights + fee'],'fee has a default. no return gives None'],
    ['[b["city"] for b in bs if b["nights"] > 3]','filter the rows and take one field'],
    ['sorted(bs, key=lambda b: -b["nights"])','new list, longest stay first'],
  ]},
  {title:'files and errors',items:[
    [['with open(path, newline="",','          encoding="utf-8") as f:','    rows = list(csv.DictReader(f))'],'CSV rows as dicts. every value is text'],
    ['data = json.load(f)','JSON file to lists and dicts'],
    [['try:','    nights = int(text)','except ValueError:','    bad.append(text)'],'catch only the error you expect'],
    ['raise ValueError("no rows")','stop the job with your own message'],
  ]},
  {title:'pandas',items:[
    ['pd.read_csv(path, parse_dates=["check_in"])','load a CSV, read check_in as dates'],
    ['df[(df["nights"]>9) & (df["guests"]>2)]','filter: one ( ) around each condition'],
    [['df.loc[df["status"] == "cancelled",','       "amount_vnd"] = 0'],'change some rows. overwrites the values'],
    [['j = df.merge(listings, on="listing_id",','    how="left", validate="many_to_one")'],'join, fail if the right key repeats'],
    ['j.groupby("city").agg(n=("nights", "sum"))','one total per city'],
  ]},
  {title:'DuckDB',items:[
    [['sql = """FROM \'data/listings.csv\'','         WHERE city = $city"""','duckdb.sql(sql, params={"city": "Hue"})'],'query a file. pass values, no f-strings'],
    ['duckdb.sql("FROM df").df()','query a DataFrame, get one back'],
    [['with duckdb.connect("my.duckdb") as con:','    con.execute("""CREATE OR REPLACE TABLE',"      t AS FROM 'data/listings.csv'\"\"\")"],'save a table. replaces an old one'],
    [['duckdb.sql("""COPY (FROM df)','  TO \'out.parquet\' (FORMAT parquet)""")'],'write Parquet. overwrites the file'],
  ]},
  {title:'HTTP APIs',items:[
    [['r = requests.get(url, timeout=10)','r.raise_for_status()','data = r.json()'],'stop on a 4xx or 5xx answer'],
    [['h = {"Authorization": f"Bearer {token}"}','requests.get(url, headers=h, timeout=10)'],'send a token. keep it out of the code'],
    [['while page is not None:','    r = requests.get(url, timeout=10,','        params={"page": page})','    r.raise_for_status()','    rows.extend(r.json()["bookings"])','    page = r.json()["next_page"]'],'collect every page (page=1, rows=[])'],
    ['time.sleep(pause * 2**attempt)','before a retry, wait longer each time'],
  ]},
  {title:'tests, projects and scripts',items:[
    ['pytest workspace/test_nights.py','run the test_ functions in a file'],
    [['with pytest.raises(ValueError):','    stay_total(850_000, 0)'],'the test passes only if this raises'],
    [['uv init --no-package booking-report','cd booking-report','uv add duckdb','uv add --dev pytest'],'new project with its packages'],
    ['uv run main.py','run inside the project, no activate'],
    ['p.add_argument("--month", required=True)','argparse (p is the parser): a needed option'],
    ['sys.exit(main())','exit code: 0 is success, 1 is failure'],
  ]},
]});
