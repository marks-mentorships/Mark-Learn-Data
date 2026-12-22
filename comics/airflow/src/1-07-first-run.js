// size: 1500x2000
// out: comics/airflow/images/1-07-first-run.png
// kit: tools/comic-kit.js
// Reader gets: A new dag starts paused: switch it on, trigger it, and read the task’s log in the UI.
cCaption('start airflow, open the UI, and find the dag. it is asleep.',140,{size:62,maxW:1250});
const t=frame(120,270,1260,200,'terminal');text('$ ./start.sh',160,t+55,42,'start');text('a small script that runs airflow standalone',160,t+108,38,'start',GREY);
const b=frame(70,510,1360,480,'browser','http://localhost:8090');
const tg=(x,y,on)=>{rect(x,y,110,56,{strokeWidth:2.8});ell(x+(on?82:28),y+28,42,42,{fill:INK,fillStyle:on?'solid':'hachure',strokeWidth:2.4});};
text('first_dag',120,b+75,48,'start');tg(420,b+40,false);text('paused',575,b+80,38,'start',GREY);
line(90,b+125,1410,b+125,{strokeWidth:2});
text('1 switch it on',300,b+190,42);tg(130,b+240,false);arrow([[260,b+268],[290,b+264],[322,b+268]]);tg(360,b+240,true);
ell(415,b+268,170,110,{stroke:BLUE,strokeWidth:3.5});
text('2 trigger',750,b+190,42);rect(690,b+225,120,100);[[[730,b+248],[730,b+302]],[[730,b+248],[778,b+275]],[[778,b+275],[730,b+302]]].forEach(([p,q])=>line(...p,...q,{strokeWidth:4}));
text('3 open the log',1180,b+190,42);rect(1120,b+225,120,100);[252,276,300].forEach(v=>line(1145,b+v,1215,b+v,{strokeWidth:2.4}));
rect(70,1020,1360,170);text('task hello',110,1085,42,'start');line(360,1068,378,1088,{strokeWidth:5});line(378,1088,415,1042,{strokeWidth:5});
highlight(100,1112,500,62);text('Hello from Airflow!',110,1157,44,'start');
const gy=1900,s=0.55,head=gy-790*s;
person(1080,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('new dags start paused. good to know!',560,1370,{to:[1060,head],size:48,maxW:460});
cLabel('an',1080+70*s,gy-380*s);
signature();
