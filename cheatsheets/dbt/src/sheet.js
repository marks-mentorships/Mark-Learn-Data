// size: 2480x3508
// out: cheatsheets/dbt/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the dbt commands and patterns of the course on one page, in course order.
csSheet({title:'dbt',slug:'dbt',sub:'dbt Core 1.11 with DuckDB. run the commands inside your project folder.',boxes:[
  {title:'set up a project',items:[
    ['dbt init dbt_project','make a new project folder'],
    [['dbt_project:','  target: dev','  outputs:','    dev:','      type: duckdb','      path: ../database/dev.duckdb'],'profiles.yml: how dbt connects'],
    ['dbt debug','test the setup and the connection'],
  ]},
  {title:'sources and models',items:[
    [['sources:','  - name: jaffle_shop','    schema: main','    tables:','      - name: raw_customers'],'a .yml in models/: declare raw tables'],
    [["{{ source('jaffle_shop',","    'raw_customers') }}"],'read a raw table in a model'],
    ["{{ ref('stg__orders') }}",'read a model. sets the build order'],
    ['dbt ls --resource-type source','list the declared raw tables'],
  ]},
  {title:'build and look',items:[
    ['dbt build','seeds, models, snapshots and tests'],
    ['dbt run --select stg__customers','build one model, no tests'],
    ['dbt build --select +fct_orders','it and everything upstream'],
    ['dbt build --select fct_orders+','it and everything downstream'],
    ['dbt show --select fct_orders --limit 5','preview rows, builds nothing'],
    ['dbt seed','load the small CSV files in seeds/'],
    [['dbt docs generate','dbt docs serve --port 8080'],'make the docs site, then open it'],
  ]},
  {title:'tests',items:[
    ['tests: [unique, not_null]','under a column in a .yml file'],
    [['- accepted_values:','    values: [placed, shipped, completed,','      return_pending, returned]'],'under tests: only these values'],
    [['- relationships:',"    to: ref('dim_customers')",'    field: customer_id'],'under tests: every key exists there'],
    [['dbt test --select staging','dbt test --select test_type:singular'],'a folder; your .sql in tests/ (0 rows: pass)','apart'],
  ]},
  {title:'materializations and history',items:[
    ["{{ config(materialized='table') }}",'or view, ephemeral, incremental'],
    [["{{ config(materialized='incremental',","    unique_key='order_id',","    incremental_strategy='merge') }}",'{% if is_incremental() %}','where order_date >','  (select max(order_date) from {{ this }})','{% endif %}'],'add newer rows; same key: update, no copy'],
    ['dbt run --full-refresh','drop and rebuild incremental models'],
    [['{% snapshot orders_snapshot %}',"{{ config(target_schema='snapshots',","  unique_key='order_id', strategy='check',","  check_cols=['status']) }}","select * from {{ ref('stg__orders') }}",'{% endsnapshot %}'],'in snapshots/. run: dbt snapshot'],
  ]},
  {title:'macros and upkeep',items:[
    [['{% macro cents_to_dollars(col) %}','  round(1.0 * {{ col }} / 100, 2)','{% endmacro %}'],"in macros/. use: {{ cents_to_dollars('amount') }}"],
    [['dbt clean','dbt deps'],'delete target/, dbt_packages/; reinstall'],
    ['dbt source freshness','is raw data old? set limits in sources'],
  ]},
  {title:'put it together: slim CI, build only what changed',wide:true,items:[
    ['dbt build --select state:modified+ --defer --state prod_state --target ci','changed models and downstream; read the rest from production (prod_state/ has its manifest)'],
  ]},
]});
