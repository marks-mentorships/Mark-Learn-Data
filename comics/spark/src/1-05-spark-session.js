// size: 1500x2000
// out: comics/spark/images/1-05-spark-session.png
// kit: tools/comic-kit.js
// Reader gets: every spark program starts with a SparkSession; `local[*]` means run on this machine with one thread per core.
cCaption('every spark program starts by opening a SparkSession',150,{size:64});
frame(50,330,1400,590,'editor','views_by_city.py');
highlight(140,714,360,54);
lines(['from pyspark.sql import SparkSession','','spark = (','    SparkSession.builder','    .appName("learn-spark")','    .master("local[*]")','    .getOrCreate()',')'],80,460,42,58);
[[692,'the name you will look for later'],[750,'where to run'],[808,'reuse a session, or start one']].forEach(([y,t])=>{
  text(t,1420,y,38,'end',GREY);});
[['local','1 thread'],['local[4]','4 threads'],['local[*]','1 thread per core']].forEach(([a,b],i)=>{text(a,330,990+i*62,46,'start');text(b,680,990+i*62,46,'start',GREY);});
const gy=1880,s=0.6,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('no cluster yet. my laptop is enough to learn on.',860,1300,{to:[340,head],size:48,maxW:620});
cLabel('an',255,gy-230,{side:'left'});
signature();
