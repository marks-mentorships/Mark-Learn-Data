// size: 1500x2000
// out: comics/timestamps/images/1-08-same-word-other-meaning.png
// kit: tools/comic-kit.js
// kit: comics/timestamps/kit.js
// Reader gets: plain TIMESTAMP is a wall clock in Postgres and a moment in BigQuery. in Postgres, timestamptz means "with time zone", but it does not keep the zone.
cCaption('the names do not help.\nask what the type keeps.',140,{size:64});
const X=[40,290,680,1070,1460],Y0=330,YH=620,RH=150,YE=YH+4*RH;
const mid=i=>(X[i]+X[i+1])/2;
highlight(mid(2)-125,YH+RH+42,250,72);
rect(X[0],Y0,X[4]-X[0],YE-Y0,{strokeWidth:3.4});line(X[0],YH,X[4],YH,{strokeWidth:3});
[1,2,3].forEach(i=>line(X[i],i===3?545:Y0,X[i],YE,{strokeWidth:1.8,stroke:GREY,roughness:0.6}));
[1,2,3].forEach(i=>line(X[0],YH+i*RH,X[4],YH+i*RH,{strokeWidth:1.8,stroke:GREY,roughness:0.6}));
tsNail(mid(1),455,62);tsClock(mid(1),455,62,10,30);text('a wall clock',mid(1),590,42);
line(X[2]+60,515,X[4]-60,515,{strokeWidth:3.4});tsPin((X[2]+X[4])/2,515,0.95);
text('database',X[0]+20,590,42,'start');text('a moment',mid(2),590,42);text('moment + offset',mid(3),590,40);
[['Snowflake','TIMESTAMP_NTZ','TIMESTAMP_LTZ','TIMESTAMP_TZ'],['Postgres','timestamp','timestamptz',''],['BigQuery','DATETIME','TIMESTAMP',''],['Databricks','TIMESTAMP_NTZ','TIMESTAMP','']].forEach((r,j)=>{
  const y=YH+j*RH+90;text(r[0],X[0]+20,y,40,'start');[1,2,3].forEach(i=>text(r[i]||'none',mid(i),y,38,'middle',r[i]?INK:GREY));});
// the same words in two tools
text('two databases, the same words: "timestamp with time zone"',W/2,1340,50);
rect(80,1580,390,140,{strokeWidth:3.2});text('10:30+07',275,1672,64);text('you write',275,1550,44,'middle',GREY);
arrow([[485,1635],[580,1580],[675,1562]],{strokeWidth:3.2});arrow([[485,1665],[580,1720],[675,1747]],{strokeWidth:3.2});
text('it keeps',880,1460,44,'middle',GREY);
rect(690,1490,380,130,{strokeWidth:3.2});text('03:30Z, +07',880,1575,58);text('Snowflake',1105,1546,50,'start');text('TIMESTAMP_TZ',1105,1602,38,'start');
rect(690,1690,380,130,{strokeWidth:3.2});text('03:30Z',710,1775,58,'start');text('+07',1032,1775,58,'end',GREY);line(918,1760,1042,1750,{strokeWidth:4});text('Postgres',1105,1746,50,'start');text('timestamptz',1105,1802,38,'start');
signature();
