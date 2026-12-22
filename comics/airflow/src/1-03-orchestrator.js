// size: 1500x2000
// out: comics/airflow/images/1-03-orchestrator.png
// kit: tools/comic-kit.js
// Reader gets: An orchestrator runs tasks in dependency order, and the picture of tasks and arrows is called a DAG.
cCaption('what an needs is an orchestrator: it knows what must run before what',150,{size:62,maxW:1250});
highlight(670,305,160,70);text('DAG',750,362,62);
rect(70,300,300,90,{strokeWidth:2.6});text('airflow',220,362,52);
const y=480;
[['extract',160],['transform',600],['load',1040]].forEach(([n,x])=>{rect(x,y,300,120);text(n,x+150,y+78,48);});
arrow([[465,y+60],[530,y+52],[595,y+60]]);arrow([[905,y+60],[970,y+52],[1035,y+60]]);
text('task',215,y-30,40,'middle',GREY);line(268,y-42,300,y-4,{strokeWidth:2,stroke:GREY});
text('dependency',1000,y-55,40,'middle',GREY);line(995,y-42,972,y+45,{strokeWidth:2,stroke:GREY});
lines(['directed: arrows have a direction','acyclic: no loops','graph: boxes and arrows'],90,720,48,85);
// crossed-out loop
rect(935,850,175,80,{strokeWidth:2.4});text('extract',1022,902,38);rect(1270,850,150,80,{strokeWidth:2.4});text('load',1345,902,38);
arrow([[1115,875],[1190,865],[1265,875]],{strokeWidth:2.4});
arrow([[1345,935],[1270,1000],[1130,1000],[1040,940]],{strokeWidth:2.4});
line(1150,960,1230,1040,{strokeWidth:4});line(1230,960,1150,1040,{strokeWidth:4});
const gy=1900,s=0.45,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});person(1110,gy,{s,pose:'think',look:-1});
cBubble('so transform waits until extract succeeds?',1100,1190,{to:[1105,head],size:46,maxW:560});
cBubble('yes. and airflow keeps a log of every task.',400,1330,{to:[340,head],size:46,maxW:560});
cLabel('tuan',330-70*s,gy-380*s,{side:'left'});cLabel('an',1110+70*s,gy-380*s);
signature();
