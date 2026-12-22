// size: 1500x2000
// out: comics/airflow/images/1-05-executors.png
// kit: tools/comic-kit.js
// Reader gets: The executor decides where tasks run: on the same machine, on a fleet of workers, or in one pod per task.
cCaption('who runs the tasks? that choice is called the executor.',150,{size:64,maxW:1200});
const eb=(x,y,w,h,s,z=38)=>{rect(x,y,w,h,{strokeWidth:2.6});text(s,x+w/2,y+h/2+z*0.33,z);};
const ea=(x1,y1,x2,y2)=>arrow([[x1,y1],[(x1+x2)/2,(y1+y2)/2-3],[x2,y2]],{strokeWidth:2.4});
highlight(70,332,350,62);text('LocalExecutor',80,378,48,'start');text('one machine. simple. the default.',1420,378,38,'end',GREY);
rect(80,410,940,180);eb(120,455,240,90,'scheduler');[470,650,830].forEach(x=>eb(x,455,150,90,'task'));ea(368,500,462,500);
text('CeleryExecutor',80,672,48,'start');text('add machines to do more',1420,672,38,'end',GREY);
eb(80,780,240,90,'scheduler');eb(440,780,200,90,'queue');ea(330,825,432,825);
[[700,'worker 1'],[950,'worker 2'],[1200,'worker 3']].forEach(([x,n])=>{rect(x,720,220,180,{strokeWidth:3});text(n,x+110,765,38);eb(x+40,795,140,75,'task');});
ea(645,825,695,825);
[[1060,590],[1310,520]].forEach(([x,sx])=>{curve([[sx,875],[sx+80,945],[x-90,950],[x,906]],{strokeWidth:2.4});arrow([[x-9,911],[x-4,908],[x,904]],{strokeWidth:2.4});});
text('KubernetesExecutor',80,1012,48,'start');text('a fresh pod for each task',1420,1012,38,'end',GREY);
eb(80,1075,240,90,'scheduler');
[[480,'pod'],[780,'pod'],[1080,'pod']].forEach(([x,n])=>{ell(x+120,1143,280,206,{strokeWidth:2.6});text(n,x+120,1102,38,'middle',GREY);eb(x+50,1124,140,75,'task');});
ea(330,1120,455,1130);curve([[220,1170],[400,1270],[780,1285],[888,1262]],{strokeWidth:2.4});arrow([[884,1264],[892,1259],[900,1252]],{strokeWidth:2.4});
curve([[200,1170],[420,1300],[1060,1310],[1188,1262]],{strokeWidth:2.4});arrow([[1184,1264],[1192,1259],[1200,1252]],{strokeWidth:2.4});
const gy=1900,s=0.5,head=gy-790*s;
person(1130,gy,{s,mood:'happy',look:-1});
cBubble('we have one machine. LocalExecutor it is, for now.',590,1500,{to:[1100,head+10],size:46,maxW:520});
cLabel('an',1130+70*s,gy-380*s);
signature();
