// size: 1500x2000
// out: comics/cicd/images/1-02-friday-rename.png
// kit: tools/comic-kit.js
// Reader gets: a mistake that nobody checks on Friday breaks the build on Monday, and people read old numbers.
cCaption('on friday an renames a column. on monday morning the tables are rebuilt.',110,{size:60,maxW:1250});
const e=frame(60,260,1060,240,'editor','stg_bookings.sql');
text('status,',110,e+65,42,'start');line(100,e+50,250,e+50,{strokeWidth:3.4});
text('status as booking_status,',110,e+130,42,'start');
arrow([[900,500],[960,560],[950,625]]);
const t=frame(60,640,1380,380,'terminal','dbt build');
highlight(128,t+132,432,54);
lines(['[ERROR]: in model fct_bookings','  Binder Error: Values list "bookings" does not have','  a column named "status"','...','Done. PASS=13 WARN=0 ERROR=1 SKIP=7 NO-OP=0 REUSED=0 TOTAL=21'],100,t+66,38,54);
const gy=1880,s=0.55,head=gy-790*s;
person(200,gy,{s,mood:'neutral',look:1});
person(1290,gy,{s,pose:'think',mood:'unsure',look:-1});
rect(400,1530,390,270,{strokeWidth:3});text('city_revenue',595,1590,44);line(430,1615,760,1615,{strokeWidth:2});
text('last week\u2019s',595,1685,42,'middle',GREY);text('numbers',595,1745,42,'middle',GREY);
cBubble('the revenue looks fine. nothing changed at all.',430,1230,{to:[215,head],size:46,maxW:500});
cBubble('that is the problem.',1000,1270,{to:[1265,head],size:46,maxW:340,think:true});
cLabel('an',1290-70*s,gy-380*s,{side:'left'});
cLabel('linh',200+70*s,gy-380*s);
signature();
