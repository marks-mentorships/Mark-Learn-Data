// size: 1500x2000
// out: comics/snowflake/images/2-05-time-travel.png
// kit: tools/comic-kit.js
// Reader gets: snowflake keeps old versions of a table, so a wrong DELETE can be undone by reading the table just before it.
cCaption('an deletes the wrong rows. then an reads the table as it was one step before.',150,{size:60,maxW:1300});
line(140,480,1360,480,{strokeWidth:3});
[230,1270].forEach(x=>ell(x,480,34,34,{fill:INK,fillStyle:'solid'}));
text('99 rows',230,430,48); text('95 rows',1270,430,48);
text("DELETE ... WHERE STATUS = 'returned'",750,350,42);
line(750,375,750,480,{strokeWidth:2.4});
highlight(135,884,780,62);
rect(100,660,1300,310,{strokeWidth:2.6});
lines(['SET del_qid = LAST_QUERY_ID();','','SELECT * FROM WORK.ORDERS_TT','  BEFORE(STATEMENT => $del_qid);'],160,735,44,66);
arrow([[640,648],[470,600],[290,560],[235,510]],{stroke:BLUE,strokeWidth:4});
text('90 days: Enterprise edition',1390,1040,38,'end',GREY);
const gy=1920,s=0.5,head=gy-790*s;
person(330,gy,{s,mood:'unsure',look:1}); person(1130,gy,{s,mood:'happy',look:-1,pose:'wave'});
cLabel('tuan',285,gy-200,{side:'left'}); cLabel('an',1175,gy-180);
cBubble('do we need last night\u2019s backup?',390,1240,{to:[340,head],size:46,maxW:460});
cBubble('no. old versions stay for 1 day, or up to 90.',1050,1240,{to:[1125,head],size:46,maxW:500});
signature();
