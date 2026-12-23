// size: 2480x3508
// out: cheatsheets/snowflake/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the SQL of the Snowflake course on one page, in course order.
csSheet({title:'Snowflake',slug:'snowflake',sub:'names assume database LEARN_SNOWFLAKE is in use. RAW and WORK are its schemas.',boxes:[
  {title:'warehouses and access',items:[
    [['CREATE WAREHOUSE LEARN_WH AUTO_SUSPEND=60','  WAREHOUSE_SIZE=XSMALL AUTO_RESUME=TRUE;'],'compute that stops when idle'],
    [['GRANT USAGE ON SCHEMA RAW','  TO ROLE LEARN_READER;'],'also needed on the database and warehouse'],
    [['GRANT SELECT ON FUTURE TABLES','  IN SCHEMA RAW TO ROLE LEARN_READER;'],'new tables only. old ones: ON ALL TABLES'],
  ]},
  {title:'load files',items:[
    [['CREATE STAGE RAW.LANDING;','CREATE FILE FORMAT RAW.CSV_FMT','  TYPE = CSV SKIP_HEADER = 1;'],'a place for files, and how to read them'],
    [['PUT file://data/raw_orders.csv','  @RAW.LANDING AUTO_COMPRESS = TRUE;'],'upload from snow sql, not a worksheet'],
    [['COPY INTO RAW.RAW_ORDERS','  FROM @RAW.LANDING/raw_orders.csv','  FILE_FORMAT=(FORMAT_NAME=RAW.CSV_FMT);'],'load with a saved file format'],
    ['  VALIDATION_MODE = RETURN_ERRORS','add to COPY: list bad rows, load nothing'],
  ]},
  {title:'query JSON',items:[
    [['SELECT v:order_id::INTEGER AS order_id,','  v:at::TIMESTAMP_NTZ AS at'],'read VARIANT fields and cast them'],
    [['QUALIFY ROW_NUMBER() OVER (PARTITION BY','  order_id ORDER BY at DESC) = 1'],'put after FROM ORDER_EVENTS: latest per order'],
    [['FROM RAW.ORDER_EVENTS e,','  LATERAL FLATTEN(input => e.v:items) f'],'one row per array item (f.value)'],
  ]},
  {title:'undo and clone',items:[
    [['SELECT * FROM WORK.ORDERS_TT','  AT(OFFSET => -60*5);'],'the table as it was 5 minutes ago'],
    [['SET del_qid = LAST_QUERY_ID();','SELECT * FROM WORK.ORDERS_TT','  BEFORE(STATEMENT => $del_qid);'],'run SET right after the bad statement'],
    ['UNDROP TABLE WORK.ORDERS_TT;','bring back a dropped table'],
    ['CREATE SCHEMA RAW_DEV CLONE RAW;','a copy that shares the stored data'],
  ]},
  {title:'pipelines and dbt',items:[
    [['CREATE STREAM WORK.ORDERS_STREAM','  ON TABLE WORK.ORDERS_SRC;'],'records inserts, updates and deletes'],
    [['CREATE TASK WORK.APPLY_ORDERS','  WAREHOUSE = LEARN_WH','  SCHEDULE = \'60 MINUTES\'',"  WHEN SYSTEM$STREAM_HAS_DATA(","    'WORK.ORDERS_STREAM')",'AS <your MERGE>;'],'a new task starts suspended'],
    ['EXECUTE TASK WORK.APPLY_ORDERS;','run once. ALTER TASK ... RESUME schedules'],
    [['CREATE DYNAMIC TABLE WORK.ORDER_COUNTS',"  TARGET_LAG='1 hour' WAREHOUSE=LEARN_WH",'AS SELECT user_id, COUNT(*) AS order_count','  FROM RAW.RAW_ORDERS GROUP BY user_id;'],'a query Snowflake keeps up to date'],
    [['EXECUTE DBT PROJECT WORK.LEARN_DBT',"  ARGS = 'build --target prod';"],'run dbt inside Snowflake'],
  ]},
  {title:'protect and speed up',items:[
    [['CREATE MASKING POLICY WORK.EMAIL_MASK','  AS (val STRING) RETURNS STRING ->',"  CASE WHEN CURRENT_ROLE()='ACCOUNTADMIN'","  THEN val ELSE '***MASKED***' END;"],'hide a value (Enterprise)'],
    [['ALTER TABLE WORK.CUSTOMERS_PII','  MODIFY COLUMN EMAIL','  SET MASKING POLICY WORK.EMAIL_MASK;'],'attach the policy to a column'],
    [['SET qid = LAST_QUERY_ID();','SELECT * FROM TABLE(','  GET_QUERY_OPERATOR_STATS($qid));'],'run right after a query: where was the work?'],
    [['ALTER TABLE WORK.ORDERS_SAMPLE','  CLUSTER BY (O_ORDERDATE);'],'group rows by a column (costs credits)'],
  ]},
  {title:'share, AI and command line',items:[
    [['CREATE SHARE ORDERS_SHARE;','GRANT USAGE ON DATABASE LEARN_SNOWFLAKE','  TO SHARE ORDERS_SHARE;'],'start a share. then grant schema and view'],
    [["SELECT AI_COMPLETE('claude-sonnet-5',","  'Say hello in one sentence');"],'ask a model (uses credits, needs a card)'],
    ['snow sql -q "SELECT 1"','run SQL from the terminal (-f for a file)'],
  ]},
]});
