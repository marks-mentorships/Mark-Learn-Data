// size: 1500x2000
// out: comics/airflow/images/4-04-pools.png
// kit: tools/comic-kit.js
// Reader gets: A pool has a fixed number of slots, so only that many tasks can use a shared system at the same time.
cCaption("more workers, more queries, all at once. tuan's app db is sweating again.",140,{size:62});
rect(70,300,900,300);text('app_db_pool, 2 slots',520,360,46);
[[100,'copy_bookings'],[530,'copy_listings']].forEach(([x,n])=>{rect(x,400,410,170);text(n,x+205,470,44);text('running',x+205,535,40,'middle',GREY);});
highlight(95,628,420,135);
rect(100,635,410,120,{strokeLineDash:[14,12],disableMultiStroke:true});text('copy_payments',305,685,44);text('waiting',305,735,40,'middle',GREY);
text('create the pool first.',580,685,40,'start',GREY);text('without it the task never starts',580,738,40,'start',GREY);
cyl(1130,310,260,290);text('app db',1260,495,46);
arrow([[980,450],[1050,440],[1120,450]],{stroke:BLUE,strokeWidth:3.4});
rect(70,800,1360,100,{strokeWidth:2.4});
text('airflow pools set app_db_pool 2 "protect the app db"',750,866,40);
const gy=1800,s=0.6,head=gy-790*s;
person(170,gy,{s,mood:'unsure',look:1});person(1330,gy,{s,mood:'happy',look:-1});
frame(340,1480,820,250,'editor');
lines(['@task(pool="app_db_pool")','def copy_payments(): ...'],390,1630,44,62);
cBubble("two at a time. that's my limit.",380,1130,{to:[180,head],size:46,maxW:400});
cBubble('the pool counts across all dags.',1110,1130,{to:[1320,head],size:46,maxW:400});
text('tuan',170,gy+80,50);text('an',1330,gy+80,50);
signature();
