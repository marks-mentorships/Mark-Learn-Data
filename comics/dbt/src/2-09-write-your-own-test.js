// size: 1500x2000
// out: comics/dbt/images/2-09-write-your-own-test.png
// kit: tools/comic-kit.js
// Reader gets: a dbt test is a query that looks for bad rows: zero rows back means pass, one or more means fail.
cCaption('how does a test work? it looks for bad rows and hopes to find none.',130,{size:62,maxW:1200});
frame(40,310,1420,320,'editor');
text('tests/assert_no_negative_payment_totals.sql',800,359,38);
lines(['select booking_id, total_amount',"from {{ ref('int_booking_payments') }}",'where total_amount < 0'],90,450,44,62);
const tb=(x,filled)=>{rect(x,680,500,180,{strokeWidth:2.8});line(x,740,x+500,740,{strokeWidth:2.4});line(x+250,680,x+250,860,{strokeWidth:2});
  text('booking_id',x+125,724,38);text('total_amount',x+375,724,38);
  if(filled)[0,250].forEach(d=>rect(x+d+55,777,140,46,{fill:GREY,fillStyle:'hachure',strokeWidth:2,stroke:GREY}));};
tb(160,false); tb(840,true);
highlight(205,890,410,66);
text('0 rows = PASS',410,938,52); text('1 row = FAIL',1090,938,52);
frame(150,990,1200,150,'terminal');
text('PASS assert_no_negative_payment_totals',200,1110,42,'start');
const gy=1900,s=0.4,head=gy-790*s;
person(280,gy,{s,pose:'wave',mood:'happy',look:1});
person(1200,gy,{s,pose:'think',mood:'neutral',look:-1});
cLabel('an',280-70*s,gy-380*s,{side:'left'}); cLabel('tuan',1200+70*s,gy-380*s);
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('so finding nothing is good news?',1110,1300,{to:[1200,head],size:46,maxW:450});
cBubble('exactly. any rule i can write in sql, i can test.',400,1385,{to:[285,head],size:41,maxW:600});
signature();
