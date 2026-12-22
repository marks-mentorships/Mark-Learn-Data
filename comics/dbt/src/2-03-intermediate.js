// size: 1500x2000
// out: comics/dbt/images/2-03-intermediate.png
// kit: tools/comic-kit.js
// Reader gets: an intermediate model changes what one row means: from one row per payment to one row per booking.
const dTbl=(x,y,ws,rows,sz=40,rh=62)=>{const tw=ws.reduce((a,b)=>a+b,0),th=rows.length*rh;rect(x,y,tw,th,{strokeWidth:2.8});
  rows.slice(1).forEach((r,i)=>line(x,y+(i+1)*rh,x+tw,y+(i+1)*rh,{strokeWidth:i?1.6:2.6,stroke:i?GREY:INK}));
  let cx=x;ws.forEach((w,j)=>{if(j)line(cx,y,cx,y+th,{strokeWidth:2});rows.forEach((r,i)=>text(r[j],cx+w/2,y+i*rh+rh/2+sz*0.33,sz));cx+=w;});};
cCaption('booking 43 was paid in two parts. an wants one row per booking.',150,{size:62,maxW:1200});
text('stg__payments',300,390,44); text('one row per payment',300,440,38,'middle',GREY);
text('int_booking_payments',1070,390,44); text('one row per booking',1070,440,38,'middle',GREY);
highlight(690,614,780,66);
dTbl(90,480,[230,170],[['booking_id','amount'],['42','40'],['43','15'],['43','30'],['46','60']],40,68);
dTbl(690,480,[215,255,310],[['booking_id','total_amount','payment_count'],['42','40','1'],['43','45','2'],['46','60','1']],38,68);
line(505,625,525,625,{strokeWidth:2.6}); line(525,625,525,740,{strokeWidth:2.6}); line(505,740,525,740,{strokeWidth:2.6});
arrow([[530,682],[600,650],[682,647]],{stroke:BLUE,strokeWidth:4});
lines(['sum(amount)','count(*)','group by booking_id'],750,900,46,70,'middle');
text('4 rows in, 3 rows out',750,1140,44,'middle',GREY);
const gy=1880,s=0.62,head=gy-790*s;
person(1150,gy,{s,pose:'think',mood:'happy',look:-1});
cLabel('an',1150+70*s,gy-380*s);
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('15 + 30 = 45. now each booking appears only once.',620,1340,{to:[1120,head],size:48,maxW:680});
signature();
