// size: 1500x2000
// out: comics/spark/images/2-10-read-the-plan.png
// kit: tools/comic-kit.js
// Reader gets: `explain()` prints the plan, and `Exchange` is where the shuffle happens.
cCaption('before an runs it on the big log, she reads the plan',150,{size:62});
frame(50,320,1400,740,'terminal','events.groupBy("city").count().explain()');
[['HashAggregate(keys=[city], functions=[count(1)])','4  add up the counts'],
 ['+- Exchange hashpartitioning(city, 200)','3  shuffle'],
 ['   +- HashAggregate(keys=[city], functions=[partial_count(1)])','2  count inside each piece'],
 ['      +- FileScan parquet [city]','1  read the file']].forEach(([l,n],i)=>{const y=480+i*155;
  if(i==1)highlight(80,596,730,54);text(l,90,y,40,'start');text(n,300,y+66,40,'start',GREY);});
arrow([[1330,1000],[1330,730],[1330,460]]);
const gy=1900,s=0.56,head=gy-790*s;
person(270,gy,{s,mood:'unsure',look:1});
person(1230,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('it counts twice?',430,1250,{to:[280,head],size:48,maxW:420});
cBubble('small counts first, then the total. like reduceByKey.',1030,1240,{to:[1215,head],size:46,maxW:480});
cLabel('tuan',320,gy-220); cLabel('an',1180,gy-220,{side:'left'});
signature();
