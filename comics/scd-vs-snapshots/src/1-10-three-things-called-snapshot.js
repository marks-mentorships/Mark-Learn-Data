// size: 1500x2000
// out: comics/scd-vs-snapshots/images/1-10-three-things-called-snapshot.png
// kit: tools/comic-kit.js
// Reader gets: three things are called snapshot: a dbt snapshot is a type 2 table, a daily snapshot is a full copy per day, and a periodic snapshot is a fact table with a row per home and period, such as a month.
cCaption('three things are called "snapshot".',140,{size:64,maxW:1350});
highlight(690,238,360,70);
const band=(y,name,row,when)=>{text(name,705,y+58,54,'start');text(row,705,y+122,42,'start',GREY);text('take this when',705,y+196,42,'start');lines(when,705,y+248,42,52);};
// 1 dbt snapshot
rect(80,235,560,300);line(80,300,640,300,{strokeWidth:2.4});text('price',290,282,38,'end',GREY);text('dbt_valid_from',340,282,38,'start',GREY);
[['600,000','2019-10-26'],['700,000','2020-02-01'],['900,000','2020-05-20']].forEach(([p,d],i)=>{text(p,290,358+i*70,44,'end');text(d,340,358+i*70,44,'start');});
band(235,'dbt snapshot','type 2: one row per version',['values change now and then, and','reports must remember old ones']);
// 2 daily snapshot
for(let i=9;i>=0;i--)rect(80+i*9,680-i*7,470,265,{strokeWidth:2,roughness:0.6,fill:'#fff',fillStyle:'solid'});
line(80,745,550,745,{strokeWidth:2.4});text('copy of 2020-06-30',110,726,38,'start',GREY);
[['7','1,500,000'],['8','900,000'],['9','450,000']].forEach(([n,p],i)=>{text('home '+n,110,803+i*60,44,'start');text(p,520,803+i*60,44,'end');});
band(640,'daily snapshot','one row per home and day',['the table is small, and you want','simple queries']);
// 3 periodic snapshot
rect(80,1065,560,300);line(80,1130,640,1130,{strokeWidth:2.4});text('home',110,1112,38,'start',GREY);text('month',250,1112,38,'start',GREY);text('nights',610,1112,38,'end',GREY);
[['january','18'],['february','6'],['march','17']].forEach(([m,n],i)=>{text('8',110,1188+i*70,44,'start');text(m,250,1188+i*70,44,'start');text(n,610,1188+i*70,44,'end');});
band(1050,'periodic snapshot','a fact table, per home and period',['you want totals for every month,','also for the empty ones']);
const gy=1890,s=0.48,head=gy-790*s;
person(200,gy,{s,mood:'happy',look:1});person(1280,gy,{s,mood:'neutral',look:-1});
cBubble('we already have a snapshot.',580,1530,{to:[222,head+6],size:46,maxW:380});
cBubble('good. which one?',900,1735,{to:[1242,head+30],size:46,maxW:460});
cLabel('tuan',245,1790);cLabel('an',1325,1790);
signature();
