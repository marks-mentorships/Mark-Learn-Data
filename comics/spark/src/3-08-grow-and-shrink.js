// size: 1500x2000
// out: comics/spark/images/3-08-grow-and-shrink.png
// kit: tools/comic-kit.js
// Reader gets: with dynamic allocation, spark adds executors while tasks wait and gives idle ones back.
cCaption('most of the day, an\u2019s executors sit idle.\nso let spark add and remove them.',130,{size:60,maxW:1400});
rect(40,260,1420,305,{strokeWidth:3});
lines(['spark.dynamicAllocation.enabled','spark.dynamicAllocation.minExecutors','spark.dynamicAllocation.maxExecutors','spark.dynamicAllocation.executorIdleTimeout','spark.executor.cores'],75,320,38,56);
lines(['true','1','4','30s','2'],1180,320,38,56);
text('the spark.cores.max limit is off',75,608,38,'start',GREY);
// chart: 1 at y=1000, 4 at y=760
const X0=200,y1=945,y4=735;
line(X0,665,X0,990);line(X0,990,1400,990);
text('executors',X0+10,680,38,'start');text('time',1400,1032,38,'end',GREY);
text('4',X0-35,y4+14,44);text('1',X0-35,y1+14,44);
[y1,y4].forEach(y=>line(X0,y,1340,y,{stroke:GREY,strokeWidth:2,strokeLineDash:[14,14]}));
text('max',1355,y4+14,38,'start',GREY);text('min',1355,y1+14,38,'start',GREY);
highlight(590,y4-28,420,56);
[[X0,y1,380,y1],[380,y1,380,875],[380,875,460,875],[460,875,460,805],[460,805,540,805],[540,805,540,y4],[540,y4,1060,y4],[1060,y4,1060,y1],[1060,y1,1330,y1]].forEach(l=>line(...l,{strokeWidth:4.5,roughness:0.6}));
text('tasks are waiting',740,690,42,'middle');text('idle for 30s',1200,850,42);
const gy=1860,s=0.55,head=gy-790*s;
person(300,gy,{s,mood:'neutral',look:1}); person(1200,gy,{s,mood:'happy',look:-1});
cLabel('tuan',250,gy-200,{side:'left'}); cLabel('an',1250,gy-200);

cBubble('so we don\u2019t hold machines we don\u2019t use.',360,1210,{to:[305,head-8],size:44,maxW:520});
cBubble('one while it\u2019s quiet, four when tasks pile up.',1110,1210,{to:[1195,head-8],size:44,maxW:560});
signature();
