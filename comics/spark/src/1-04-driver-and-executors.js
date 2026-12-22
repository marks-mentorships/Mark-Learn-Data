// size: 1500x2000
// out: comics/spark/images/1-04-driver-and-executors.png
// kit: tools/comic-kit.js
// Reader gets: a spark application has a driver that plans, executors that do the work, and a cluster manager that finds the machines.
cCaption('one spark application, three jobs to fill',150,{size:60,maxW:1400});
highlight(805,351,330,58);
rect(760,250,420,190);text('driver',970,320,56);text('plans the work',970,395,44);
rect(40,540,430,190);text('cluster manager',255,610,52);text('finds machines',255,685,44);
arrow([[750,330],[500,400],[330,530]]);text('i need executors',400,345,40);
[[380,'a'],[980,'b']].forEach(([x])=>{rect(x,815,440,270);text('executor',x+220,875,52);text('does the work',x+220,930,42);
  [0,1].forEach(i=>{rect(x+45+i*190,970,160,90,{strokeWidth:2.4});text('task',x+125+i*190,1030,42);});});
arrow([[830,450],[650,640],[520,800]],{stroke:BLUE,strokeWidth:3.4});text('tasks',610,650,44,'end');
arrow([[610,800],[730,660],[900,455]]);text('results',770,720,44,'start');
arrow([[1040,450],[1110,660],[1140,800]]);text('tasks',1090,690,44,'end');
arrow([[1270,800],[1240,650],[1130,455]]);text('results',1275,650,44,'start');
const gy=1910,s=0.52,head=gy-790*s;
person(280,gy,{s,look:1,mood:'happy'});person(1220,gy,{s,look:-1});
cBubble('so the driver never counts the rows itself?',420,1272,{to:[290,head],size:44,maxW:520});
cBubble('right. it tells the executors what to count.',1080,1272,{to:[1210,head],size:44,maxW:520});
cLabel('an',235,gy-220,{side:'left'});cLabel('tuan',1265,gy-220,{size:40});
signature();
