// size: 1500x2000
// out: comics/spark/images/3-02-where-is-the-driver.png
// kit: tools/comic-kit.js
// Reader gets: local mode is one machine; in client mode the driver stays where you submit; in cluster mode it moves onto a worker.
cCaption('three ways to run. the question is: where does the driver live?',150,{size:62,maxW:1200});
const dbox=(s,x,y,wd,h=80)=>{rect(x,y,wd,h,{strokeWidth:2.6});text(s,x+wd/2,y+h/2+14,44);};
[40,530,1020].forEach(x=>rect(x,330,440,700,{strokeWidth:1.6,stroke:GREY}));
text('local',260,395,56);text('client',750,395,56);text('cluster',1240,395,56);
// local
rect(90,470,340,330);text('my machine',260,530,44);dbox('driver',130,570,260);dbox('threads',130,680,260);
// client
highlight(625,548,250,64);
rect(580,450,340,200);text('where i submit',750,505,42);text('driver',750,595,48);
[540,757].forEach(x=>{rect(x,760,203,150);text('worker',x+101,810,42);rect(x+8,835,187,58,{strokeWidth:2});text('executor',x+101,875,38);});
arrow([[700,655],[670,705],[645,753]]);arrow([[800,655],[830,705],[855,753]]);
lines(['keep it running','until the job ends'],750,958,38,46,'middle');
// cluster
rect(1070,450,340,200);text('where i submit',1240,505,42);
line(1200,655,1145,770,{strokeWidth:2.6,strokeLineDash:[14,14]});
rect(1035,775,200,175);text('worker',1135,818,42);dbox('driver',1050,832,170,52);rect(1050,890,170,50,{strokeWidth:2});text('executor',1135,928,38);
rect(1250,775,200,175);text('worker',1350,818,42);rect(1265,865,170,58,{strokeWidth:2});text('executor',1350,905,38);
text('submit and walk away',1240,1000,38);
const gy=1890,s=0.55,head=gy-790*s;
person(300,gy,{s,mood:'neutral',look:1}); person(1200,gy,{s,mood:'neutral',look:-1});
cLabel('tuan',250,gy-200,{side:'left'}); cLabel('an',1250,gy-200);

cBubble('which one do we use?',320,1205,{to:[305,head-8],size:46,maxW:420});
cBubble('client. spark\u2019s standalone cluster can\u2019t run python in cluster mode.',1040,1205,{to:[1190,head-8],size:44,maxW:660});
signature();
