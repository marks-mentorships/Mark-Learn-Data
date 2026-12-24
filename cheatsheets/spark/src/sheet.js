// size: 2480x3508
// out: cheatsheets/spark/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the PySpark patterns and settings of the course on one page, in course order.
csSheet({title:'Spark',slug:'spark',sub:'Spark 4.0, PySpark. F and Window: from pyspark.sql import functions as F, Window',boxes:[
  {title:'start and submit',items:[
    ['docker compose up -d',"start the course's 5 containers"],
    [['spark = (SparkSession.builder.appName("a")','  .master("local").getOrCreate())'],'cluster: .master("spark://spark-master:7077")'],
    [['docker exec -it spark-master \\','  /opt/spark/bin/spark-submit \\','  /opt/spark/work-dir/exercises/<path>.py'],'localhost:18080 needs spark.eventLog.enabled=true'],
  ]},
  {title:'RDDs and partitions',items:[
    ['rdd = sc.parallelize(nums, 4)','4 partitions. sc = spark.sparkContext'],
    ['rdd.filter(lambda x: x > 2)','transformation: lazy, nothing runs yet'],
    ['rdd.collect()   rdd.count()   rdd.take(3)','actions: these run the work','apart'],
    ['pairs.reduceByKey(lambda a, b: a + b)','wide: shuffles rows by key'],
    ['rdd.repartition(8)   rdd.coalesce(2)','full shuffle, or merge without one','apart'],
  ]},
  {title:'DataFrames',items:[
    ['df = spark.read.parquet("orders/")','read Parquet files'],
    ['df.printSchema()   df.show()','column types, first 20 rows','apart'],
    ['df.select("name", "age")','keep these columns'],
    ['df.filter(F.col("age") > 25)','keep matching rows. same as where()'],
    ['df.withColumn("next", F.col("age") + 1)','add or replace a column'],
    [['df.groupBy("country").agg(','  F.sum("population").alias("total"))'],'one row per group (wide)'],
    [['o.join(l, F.col("o.o_orderkey")','  == F.col("l.l_orderkey"), "inner")'],'join two DataFrames aliased "o" and "l"'],
  ]},
  {title:'plans and cache',items:[
    ['df.explain("formatted")','the plan. Exchange means shuffle'],
    ['df.cache()   df.count()','cache() is lazy: an action fills it','apart'],
    ['df.unpersist()','free the cached data'],
  ]},
  {title:'tuning and faster joins',items:[
    ['.config("spark.executor.memory", "4g")','set any key below like this, on the builder'],
    ['spark.sql.shuffle.partitions=8','partitions after a shuffle. default 200'],
    ['spark.sql.files.maxPartitionBytes=256mb','largest partition when reading files'],
    ['spark.sql.adaptive.enabled=false','turn AQE off. it is on by default'],
    ['spark.sql.autoBroadcastJoinThreshold=65mb','broadcast a table this small: no shuffle'],
    [['df.write.bucketBy(5, "o_orderkey") \\','  .saveAsTable("orders_bucketed")'],'bucket both sides alike: join skips the shuffle'],
  ]},
  {title:'Spark SQL and windows',items:[
    ['df.createOrReplaceTempView("orders")','give the DataFrame a table name'],
    ['spark.sql("SELECT * FROM orders").show()','run SQL. the result is a DataFrame'],
    [['w = Window.partitionBy("customer") \\','  .orderBy("day", "order_id")'],'groups, and the row order inside them'],
    [['df.withColumn("rn",','  F.row_number().over(w)).where("rn <= 2")'],'first 2 per group. biggest: F.col("amount").desc()'],
    ['F.lag("amount").over(w)','previous row. lead() reads the next'],
    [['F.sum("amount").over(w.rowsBetween(','  Window.unboundedPreceding, 0))'],'running total'],
  ]},
  {title:'UDFs: try a built-in function first',wide:true,items:[
    ['F.coalesce(F.lower(F.trim("customer")), F.lit("unknown"))','built-ins stay in the JVM: trim, lower, fill nulls'],
    ['@F.udf("string")   # on top of def tier(amount):','Python UDF: called once per row. a null arrives as None'],
    ['@F.pandas_udf("double")   # on top of def add_tax(amount: pd.Series) -> pd.Series:','pandas UDF: called once per Arrow batch, usually much faster than a Python UDF'],
  ]},
]});
