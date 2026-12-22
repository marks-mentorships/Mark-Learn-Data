// size: 1500x2000
// out: comics/airflow/images/4-02-celery.png
// kit: tools/comic-kit.js
// Reader gets: With the CeleryExecutor the scheduler puts tasks in a queue and any number of worker machines take them.
cCaption('forty dags, one machine. it is out of memory. so they add machines.',150,{size:62});
rect(60,500,270,130);text('scheduler',195,582,46);
rect(590,500,210,130);text('redis',695,582,46);text('the queue',695,680,40,'middle',GREY);
arrow([[335,565],[460,555],[585,565]]);text('puts tasks in',462,530,38);
highlight(985,745,420,200);
[[340,150,'worker','queue: default'],[540,150,'worker','queue: default'],[740,210,'worker','queue: high_memory']].forEach(([y,h,a,b])=>{
  rect(975,y,440,h);text(a,1195,y+h/2-10,44);text(b,1195,y+h/2+45,40);});
arrow([[805,530],[880,450],[970,420]]);
arrow([[805,565],[880,600],[970,610]]);
arrow([[805,605],[870,760],[968,830]],{stroke:BLUE,strokeWidth:3.6});
text('take tasks out',730,420,38);
frame(60,730,720,240,'terminal');
text('$ docker compose up -d',95,860,44,'start');
lines(['starts all the parts,','UI on http://localhost:8091'],95,905,38,42,'start',GREY);
const gy=1800,s=0.6,head=gy-790*s;
person(170,gy,{s,look:1});person(1330,gy,{s,mood:'happy',look:-1});
frame(340,1480,820,250,'editor');
lines(['@task(queue="high_memory")','def load_big_file(): ...'],390,1630,44,62);
cBubble('need more power? add another worker.',380,1140,{to:[180,head],size:46,maxW:460});
cBubble('and heavy tasks go to the big one.',1110,1140,{to:[1320,head],size:46,maxW:460});
text('tuan',170,gy+80,50);text('an',1330,gy+80,50);
signature();
