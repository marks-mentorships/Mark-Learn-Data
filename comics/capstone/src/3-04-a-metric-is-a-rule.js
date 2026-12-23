// size: 1500x2000
// out: comics/capstone/images/3-04-a-metric-is-a-rule.png
// kit: tools/comic-kit.js
// Reader gets: a metric is a written rule about which rows count, which column to add up and which date they belong to.
cCaption('an puts three real bookings\non the table',150,{size:62,maxW:1150});
text('booking_id',120,310,42,'start',GREY);text('status',500,310,42,'start',GREY);text('amount',1080,310,42,'end',GREY);text('revenue',1380,310,42,'end',GREY);
line(100,335,1400,335);
[['31','refunded','48.00','0.00'],['44','paid','244.26','244.26'],['46','pending','147.14','0.00']].forEach((r,i)=>{const y=400+i*72;
  text(r[0],120,y,46,'start');text(r[1],500,y,46,'start');text(r[2],1080,y,46,'end');text(r[3],1380,y,46,'end');});
line(100,580,1400,580);
[['marketing: paid','244.26'],['sales: paid + pending','391.40'],['agreed: sum(revenue)','244.26']].forEach(([a,b],i)=>{const y=665+i*78;
  text(a,260,y,48,'start');text(b,1220,y,48,'end');});
const ey=frame(40,900,1420,210,'editor','fct_bookings.sql');
highlight(75,ey+38,1220,68);
text("case when status = 'paid' then amount else 0 end as revenue",90,ey+85,42,'start');
const gy=1880,s=0.5,head=gy-790*s;
person(220,gy,{s,mood:'happy',look:1});person(600,gy,{s,mood:'unsure',look:1});person(1060,gy,{s,pose:'point',to:[930,1530],mood:'happy',look:-1});
text('hoa',220,gy+75,46);text('bao',600,gy+75,46);text('an',1060,gy+75,46);
cBubble('46 will pay.\ni am sure.',450,1280,{to:[592,head],size:44,maxW:360});
cBubble('then it counts when they pay. written once, here.',1180,1280,{to:[1062,head],size:44,maxW:450});
signature();
