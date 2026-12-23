// size: 1500x2000
// out: comics/ingestion/images/2-05-all-or-only-changes.png
// kit: tools/comic-kit.js
// Reader gets: a full load moves every row each day, while an incremental load moves only what is new or changed.
cCaption('day 2. does an really have to carry everything again?',160);
const wheel=(x,y)=>{ell(x,y,100,100,{fill:'#fff',fillStyle:'solid'});ell(x,y,28,28);};
text('full load',350,385,52);
rect(80,420,470,240); rect(550,500,150,160); rect(580,525,90,60,{strokeWidth:2.4}); wheel(190,670); wheel(440,670); wheel(630,670);
text('540 rows',315,525,52); text('6 requests',315,600,46);
text('incremental load',1085,465,52);
highlight(912,508,232,66);
rect(880,490,300,195); rect(1180,560,120,125); rect(1200,577,74,42,{strokeWidth:2.4}); ell(960,700,80,80,{fill:'#fff',fillStyle:'solid'}); ell(960,700,22,22); ell(1235,700,80,80,{fill:'#fff',fillStyle:'solid'}); ell(1235,700,22,22);
text('68 rows',1030,558,52); text('1 request',1030,625,44);
lines(['simple.','sees deletes.','grows with the table.'],370,800,44,62,'middle');
lines(['small. you must remember','where you stopped.','misses deletes.'],1110,800,44,62,'middle');
text('the real app: 100M bookings, about 10,000 new a day',W/2,1050,42,'middle',GREY);
const gy=1880,s=0.5,head=gy-790*s;
person(260,gy,{s,pose:'think',mood:'neutral',look:1});
person(1240,gy,{s,mood:'neutral',look:-1});
cLabel('an',215,gy-170,{side:'left'}); cLabel('tuan',1285,gy-170,{size:40});
cBubble('for hoa\u2019s 12 homestays i just take them all.',420,1245,{to:[270,head],size:46,maxW:460});
cBubble('right. small table, full load.',1080,1270,{to:[1230,head],size:46,maxW:520});
signature();
