// size: 1500x2000
// out: comics/spark/images/3-05-size-the-executors.png
// kit: tools/comic-kit.js
// Reader gets: you choose the size of the executors; two executors with two cores each can run four tasks at once.
cCaption('an decides how much of the cluster her job may take',150,{size:62,maxW:1200});
rect(40,400,620,300,{strokeWidth:3});
lines(['spark.cores.max','spark.executor.cores','spark.executor.memory'],70,485,38,80);
lines(['4','2','2g'],580,485,38,80);
const wk=x=>{rect(x,330,340,590,{strokeWidth:3.2});text('worker',x+170,390,48);
  rect(x+25,420,290,240,{strokeWidth:2.8});text('executor, 2g',x+170,475,42);
  [0,1].forEach(i=>{rect(x+45+i*130,510,120,110,{fill:'#fff',fillStyle:'solid',strokeWidth:2.4});text('task',x+105+i*130,578,42);
    rect(x+45+i*130,710,120,110,{strokeWidth:2,stroke:GREY,strokeLineDash:[10,10]});text('free',x+105+i*130,778,42,'middle',GREY);});};
wk(710);wk(1110);
highlight(930,1003,365,54);
lines(['2 executors x 2 cores','= 4 tasks at once'],1095,980,44,64,'middle');
const gy=1860,s=0.55,head=gy-790*s;
person(300,gy,{s,mood:'neutral',look:1}); person(1200,gy,{s,mood:'neutral',look:-1});
cLabel('tuan',250,gy-200,{side:'left'}); cLabel('an',1250,gy-200);

cBubble('why not take everything?',350,1210,{to:[305,head-8],size:46,maxW:420});
cBubble('other jobs live here too. cores.max is my limit.',1060,1200,{to:[1195,head-8],size:46,maxW:600});
signature();
