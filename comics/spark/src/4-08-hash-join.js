// size: 1500x2000
// out: comics/spark/images/4-08-hash-join.png
// kit: tools/comic-kit.js
// Reader gets: a shuffled hash join skips the sorting: it builds a hash table from the smaller side, but that table must fit in memory.
cCaption('what if we skip the sorting?',150,{size:70});
text('shuffle both first',W/2,280,46,'middle',GREY);
highlight(228,412,244,58);
text('hash table,',350,390,48); text('in memory',350,455,48);
text('from payments',350,520,40,'middle',GREY);
rect(160,550,380,260,{strokeWidth:3.2}); text('43 \u2192 60',350,650,54); text('44 \u2192 35',350,750,54);
text('bookings',1200,455,48);
rect(1110,550,180,300,{strokeWidth:3});
['43','44','45'].forEach((k,i)=>{const y=635+i*90;text(k,1200,y,52);
  arrow([[1095,y-18],[820,y-18],[560,y-18]],{strokeWidth:2.8});
  text(i<2?'found':'no match',830,y-34,40,'middle',i<2?INK:GREY);});
lines(['spark.sql.join.preferSortMergeJoin = false','spark.sql.adaptive.maxShuffledHashJoinLocalMapThreshold','    = 256 * 1024 * 1024'],130,940,40,58);
text('ShuffledHashJoin',W/2,1160,56);
const gy=1900,s=0.5,head=gy-790*s;
person(250,gy,{s,mood:'happy',look:1}); person(1230,gy,{s,pose:'think',mood:'unsure',look:-1});
cLabel('an',300,gy-160); cLabel('tuan',1180,gy-160,{side:'left'});
cBubble('no sorting, only lookups.',330,1290,{to:[252,head],size:44,maxW:380});
cBubble('and if that table doesn\u2019t fit?',1140,1290,{to:[1230,head],size:44,maxW:420});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('the job can fail. so i check the sizes first.',730,1570,{to:[300,1560],size:44,maxW:420});
signature();
