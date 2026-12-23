// size: 1500x2000
// out: comics/capstone/images/1-09-upsert.png
// kit: tools/comic-kit.js
// Reader gets: an upsert inserts a new booking and updates one that already exists, so each booking stays one row.
cCaption('booking 44 arrives twice: pending on 4 january, paid on 5 january',140,{size:60,maxW:1100});
rect(40,390,500,100);text('4 jan: 44, pending, 244.26',290,455,38);
rect(40,540,500,100);text('5 jan: 44, paid, 244.26',290,605,38);
text('raw.bookings',660,390,44,'start');
text('booking_id',660,480,40,'start');text('status',945,480,40,'start');text('amount',1450,480,40,'end');
line(650,505,1460,505);
text('44',660,585,44,'start');text('pending',945,585,44,'start');line(938,572,1108,568,{strokeWidth:4});
text('paid',1145,585,44,'start');text('244.26',1450,585,44,'end');
arrow([[550,440],[600,500],[645,560]]);arrow([[550,595],[595,590],[645,575]]);
text('adding every row: 17 + 23 = 40 rows for 37 bookings',W/2,730,40,'middle',GREY);
const ty=frame(130,790,1240,370,'editor');
highlight(180,ty+80,478,56);
text('insert into raw.bookings ...',190,ty+60,42,'start');
text('on conflict (booking_id) do update set',190,ty+120,42,'start');
text('status = excluded.status,',230,ty+180,42,'start');
text('...',230,ty+240,42,'start');
text('the row that just arrived',760,ty+260,40,'start');line(750,ty+240,540,ty+200,{strokeWidth:2.4});
const gy=1900,s=0.45,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});person(1150,gy,{s,mood:'happy',look:-1});
text('an',230,gy+75,46);text('tuan',1150,gy+75,46);
cBubble('new booking? insert. known booking? update.',420,1350,{to:[240,head],size:44,maxW:510});
cBubble('that is why it is called an upsert.',1080,1350,{to:[1148,head],size:44,maxW:400});
signature();
