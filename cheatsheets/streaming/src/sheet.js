// size: 2480x3508
// out: cheatsheets/streaming/sheet.png
// kit: cheatsheets/kit.js
// Reader gets: the streaming commands and patterns of the course on one page, in course order.
csSheet({title:'Streaming',slug:'streaming',sub:'Redpanda 26.3.2, confluent-kafka 2.16.2, DuckDB 2.0.1. run ./rpk in the course folder.',boxes:[
  {title:'the broker and its topics',items:[
    ['docker compose up -d --wait','start the broker (127.0.0.1:19092)'],
    ['docker compose stop','stop it, keep the data'],
    ['docker compose down -v','DELETES the broker and all its data'],
    [['./rpk topic create orders -p 3 \\','  -c retention.ms=86400000'],'3 partitions, keep messages one day'],
    ['./rpk topic describe orders -p','offsets, one line per partition'],
    [['./rpk topic alter-config orders \\','  --set retention.ms=259200000'],'change a setting on a live topic'],
    ['./rpk topic add-partitions orders --num 3','ADD 3 partitions (not the new total)'],
  ]},
  {title:'send and read with rpk',items:[
    [["echo 'A 950000' |","  ./rpk topic produce orders -f '%k %v\\n'"],'send a key and a value'],
    ['./rpk topic consume orders -o :end','read what is there now, then stop. -n 5: only 5'],
    ['./rpk topic consume orders -p 0 -o 3 -n 1','partition 0, offset 3'],
  ]},
  {title:'produce in Python',items:[
    [['p = Producer({','  "bootstrap.servers": "127.0.0.1:19092",','  "partitioner": "murmur2_random"})'],'the setting gives the same partitions as Java'],
    [['p.produce("orders", key=key.encode(),','  value=json.dumps(event).encode(),','  on_delivery=on_delivery)'],'same key, same partition, order kept'],
    [['def on_delivery(err, msg):','    if err: print(f"refused: {err}")'],'runs once per message: did it arrive?'],
    [['p.poll(0)    # inside the loop','p.flush()    # once, at the end'],'no flush(): messages can be lost','apart'],
  ]},
  {title:'consume in Python',items:[
    [['c = Consumer({"group.id": "billing",','  "bootstrap.servers": "127.0.0.1:19092",','  "auto.offset.reset": "earliest",','  "enable.auto.commit": False})','c.subscribe(["orders"])'],'a new group starts at the oldest message'],
    [['msg = c.poll(1.0)','if msg is None: continue','if msg.error():','    raise KafkaException(msg.error())'],'poll loop: check error(), then json.loads(msg.value())'],
    [['p.produce("orders.dlq", value=msg.value(),','    headers=[("error", "not JSON")])'],'set a bad message aside, then p.flush()'],
    [['asked = [TopicPartition("orders", 0, ms)]','c.assign(c.offsets_for_times(asked))'],'start at a time, in milliseconds'],
  ]},
  {title:'groups, offsets and lag',items:[
    ['./rpk group describe billing','members, committed offsets, lag'],
    ['./rpk group seek billing --to start','read again. stop all members first'],
    ['c.commit(asynchronous=False)','save your place, after the work is done'],
  ]},
  {title:'tables and time windows (DuckDB)',items:[
    [['INSERT INTO price VALUES (?, ?, ?)','ON CONFLICT (listing_id) DO UPDATE SET','  price = excluded.price,','  changed = excluded.changed','WHERE excluded.changed > price.changed;'],'old news does not win. needs a PRIMARY KEY'],
    [['FROM raw_events QUALIFY row_number() OVER (','  PARTITION BY booking_id','  ORDER BY event_time DESC) = 1;'],'newest event of each booking'],
    [['SELECT time_bucket(INTERVAL 30 MINUTE,','  event_time), sum(amount) FROM events',"WHERE event_type = 'booking_paid'",'GROUP BY 1;'],'paid revenue per 30 minutes of event time'],
  ]},
  {title:'put it together: lose nothing, store once',wide:true,items:[
    [['con.execute("BEGIN")',
      'con.executemany("INSERT INTO events VALUES (?, ?, ?) ON CONFLICT DO NOTHING", rows)',
      'con.execute("COMMIT")                  # 1. the rows are saved',
      'c.commit(asynchronous=False)           # 2. then the group\'s place'],
     'event_id is the PRIMARY KEY, so a repeated batch adds no second row. skip executemany if rows is empty'],
  ]},
]});
