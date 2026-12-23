// size: 1500x2000
// out: comics/capstone/images/2-07-what-is-one-row.png
// kit: tools/comic-kit.js
// Reader gets: say what one row of a table stands for before you build it, then check it by counting.
cCaption('before an builds a table,\ntuan asks one question',140,{size:62});
highlight(635,367,500,70);
[['fct_bookings','one row per booking',420],['dim_listings','one row per listing',545],['dim_dates','one row per day',640]].forEach(([n,d,y])=>{
  text(n,130,y,46,'start'); text(d,660,y,46,'start'); line(110,y+28,1390,y+28,{strokeWidth:1.8,stroke:GREY});});
text('this is called the grain',660,350,38,'start',GREY);
let y=frame(150,700,1200,280,'editor');
text('select count(*) as all_rows,',200,y+60,42,'start');
text('count(distinct booking_id) as bookings',370,y+118,42,'start');
text('from analytics.fct_bookings',200,y+176,42,'start');
text('all_rows',480,1060,42); text('105',480,1140,64);
text('bookings',930,1060,42); text('105',930,1140,64);
line(660,1105,750,1103,{strokeWidth:5}); line(660,1132,750,1130,{strokeWidth:5});
curve([[1070,1110],[1095,1145],[1150,1060]],{strokeWidth:6});
text('first week loaded',W/2,1220,40,'middle',GREY);
const gy=1825,s=0.55,head=gy-790*s;
person(170,gy,{s,pose:'rest',mood:'happy',look:1});
person(1330,gy,{s,pose:'think',mood:'neutral',look:-1});
text('tuan',170,gy+65,48); text('an',1330,gy+65,48);
cBubble('what is one row?',550,1370,{to:[190,head-5],size:48,maxW:420});
cBubble('one booking. and i can count to prove it.',860,1640,{to:[1315,head-5],size:46,maxW:560});
signature();
