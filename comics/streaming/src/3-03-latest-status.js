// size: 1500x2000
// out: comics/streaming/images/3-03-latest-status.png
// kit: tools/comic-kit.js
// Reader gets: the raw table keeps every message, and a view on top shows the newest event of each booking.
const p3box=(x,y,w,h,o={})=>rect(x,y,w,h,Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:2.8},o));
cCaption('nobody wants to read 392 raw rows. so an builds a view on top.',150,{size:64,maxW:1200});
p3box(80,400,640,180,{strokeWidth:3.2});text('booking_status',400,478,54);text('200 rows: one per booking',400,545,42);
rect(770,370,660,240);line(770,450,1430,450,{strokeWidth:2.6});line(1040,370,1040,610,{strokeWidth:2});
text('booking_id',905,424,40);text('status',1235,424,40);
text('1105',905,507,42);text('booking_paid',1235,507,42);
text('1058',905,575,42);text('booking_cancelled',1235,575,42);
highlight(105,982,610,56);
const cy=frame(80,650,1340,460,'editor');
lines(['CREATE OR REPLACE VIEW booking_status AS','SELECT booking_id, city, amount,','       event_type AS status, event_time AS updated_at','FROM raw_events','QUALIFY row_number() OVER (','  PARTITION BY booking_id ORDER BY event_time DESC) = 1'],115,cy+60,40,60);
text('keep only the newest',1135,975,40,'middle',GREY);
arrow([[1180,995],[1225,1010],[1220,1038]],{stroke:GREY,strokeWidth:2.6});
p3box(80,1140,1340,130,{strokeWidth:3.2});text('raw_events',420,1225,54);text('392 rows: what arrived',1010,1222,44);
const gy=1880,s=0.55,head=gy-790*s;
person(180,gy,{s,pose:'rest',mood:'happy',look:1});
person(1320,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('is 1058 still coming?',820,1405,{to:[1290,head-5],size:46,maxW:520});
cBubble('no, cancelled. one row per booking, always the newest.',690,1655,{to:[215,head-5],size:46,maxW:640});
cLabel('an',180+70*s,gy-200*s);
cLabel('bao',1320-70*s,gy-200*s,{side:'left'});
signature();
