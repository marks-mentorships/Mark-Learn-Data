// size: 1500x2000
// out: comics/snowflake/images/3-05-query-profile.png
// kit: tools/comic-kit.js
// Reader gets: the query profile splits a query into steps with row counts, so you can see which step is slow before you change anything.
cCaption('a query is slow. an opens its profile instead of guessing.',150,{size:62});
frame(60,300,860,760,'browser','query profile (simplified)');
const box=(x,y,w,h=70)=>rect(x,y,w,h,{strokeWidth:2.8});
box(340,395,300);text('Result',490,444,42);
box(340,505,300);text('Sort',490,554,42);
box(340,615,300);text('Aggregate',490,664,42);
highlight(430,730,120,60);box(340,725,300);text('Join',490,774,42);
box(85,860,390,170);lines(['TableScan','ORDERS'],280,910,38,44,'middle');text('1,500,000 rows',280,1008,38,'middle',GREY);
box(505,860,395,170);lines(['TableScan','CUSTOMER'],702,910,38,44,'middle');text('150,000 rows',702,1008,38,'middle',GREY);
[[725,690],[615,580],[505,470]].forEach(([a,b])=>arrow([[490,a],[490,(a+b)/2],[490,b+8]]));
arrow([[280,858],[310,810],[385,797]]);arrow([[700,858],[670,810],[595,797]]);
text('look for',960,370,50,'start');
lines(['- a join that puts','  out far more','  rows than it reads','','- spilling to disk','','- a scan that reads','  every partition'],960,440,40,56);
text('snowflake\u2019s sample data',60,1112,40,'start',GREY);
const gy=1880,s=0.5,head=gy-790*s;

person(330,gy,{s,mood:'neutral',look:1});person(1150,gy,{s,mood:'neutral',look:-1});
cLabel('tuan',280,1690,{side:'left'});cLabel('an',1200,1690);
cBubble('just use a bigger warehouse.',390,1265,{to:[330,head],size:44,maxW:420});
cBubble('that helps with spilling. it won\u2019t fix a bad join.',1060,1240,{to:[1145,head],size:44,maxW:480});
signature();
