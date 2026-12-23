// size: 2480x3508
// out: cheatsheets/dashboards/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the commands and patterns of the dashboards course on one page, in course order.
csSheet({title:'Dashboards and metrics',slug:'dashboards',sub:'DuckDB 2.0, Streamlit 1.69, Altair 6.4. Mac (zsh) and Windows with WSL (bash).',boxes:[
  {title:'run the course tools',items:[
    ['python data/build.py','build the data. overwrites the old database'],
    ['python run_sql.py scratch.sql','print the result. venv active first'],
    ['streamlit run scratch_app.py','open the page. Ctrl + C stops it'],
  ]},
  {title:'define a metric once',items:[
    [["sum(amount) FILTER (WHERE status = 'paid')"],'paid revenue. one filter for one total'],
    [['SELECT status, count(*), sum(amount)','FROM fct_bookings GROUP BY status;'],'explain why two totals differ'],
    [['CREATE OR REPLACE VIEW v AS','SELECT created_at AS day, count(*) AS n','FROM fct_bookings',"WHERE status = 'paid' GROUP BY day;"],'one shared rule. keep AS before day'],
  ]},
  {title:'queries that stay right',items:[
    ['sum(revenue) / nullif(sum(bookings), 0)','ratio: divide totals, never average ratios'],
    ['count(DISTINCT user_id)','guests. recount for each period'],
    [['WITH paid AS (SELECT created_at, channel,','  count(*) AS n FROM fct_bookings',"  WHERE status = 'paid'",'  GROUP BY created_at, channel)'],'group first, then join: no fan-out'],
    ['lag(revenue) OVER (ORDER BY month)','value of the month before'],
    [["unnest(generate_series(DATE '2026-01-01',","DATE '2026-03-31', INTERVAL 1 DAY))::DATE"],'every day. LEFT JOIN data, filters in ON'],
    ['visits * conversion * avg_booking_value','= revenue. a metric tree: what moved?'],
  ]},
  {title:'choose the chart (Altair)',items:[
    [['chart = alt.Chart(df).mark_line().encode(','  x="month:T", y="revenue:Q")'],'trend: line. :T time, :Q number, :N name'],
    [['.mark_bar().encode(x="revenue:Q",','  y=alt.Y("city:N", sort="-x"))'],'bars start at zero, largest first'],
    [['color=alt.when(alt.datum.city == "Hue")','  .then(alt.value("#6d28d9"))','  .otherwise(alt.value("lightgray"))'],'one strong color. lines: add detail="city:N"'],
  ]},
  {title:'build the Streamlit app',items:[
    [['with duckdb.connect(DB,','    read_only=True) as con:','  df = con.execute(sql, params).df()'],'read, then close the file'],
    [['city = st.selectbox("City",','  ["All cities", *cities], key="city")'],'a filter. the script reruns on each change'],
    [["AND (? = 'All cities' OR city = ?)"],'pass [city, city]. never use an f-string'],
    [['if len(picked) < 2:','    st.stop()'],'date range: only one date picked so far'],
    ['st.altair_chart(chart)','show an Altair chart on the page'],
    ['@st.cache_data(ttl=600)','above def: keep results for 10 minutes'],
    ['a, b, c = st.columns(3)','a KPI row: three numbers side by side'],
    ['a.metric("Revenue", f"${x:,.0f}")','money. counts: {x:,.0f}  rates: {x:.1%}'],
    [['st.metric("Cancel rate", rate, "-0.2 pp",','          delta_color="inverse")'],'delta. inverse: down is green'],
  ]},
  {title:'test the numbers',items:[
    ['python -m pytest -q test_count.py','runs functions named test_...'],
    [['at = AppTest.from_file("app.py").run()','assert not at.exception'],'run an app without a browser'],
    [['box = at.selectbox(key="city")','box.select("Hue").run()'],'no .run(), no change'],
    ['s.revenue IS DISTINCT FROM d.revenue','like <>, but also finds missing (NULL) days'],
  ]},
  {title:'keep it trusted',items:[
    ['SELECT max(created_at) FROM fct_bookings;','freshness: show "Data through ..."'],
    ['st.warning("The data is 9 days old.")','warn when more than 2 days old'],
    ['st.metric(label, value, help=text)','definition as a tooltip'],
    ['with st.expander("Definitions"):','each metric: meaning and owner'],
  ]},
]});
