// size: 1500x2000
// out: comics/sql/images/4-08-the-missing-join.png
// kit: tools/comic-kit.js
// Reader gets: a forgotten join condition pairs every row with every row, and the plan names it: Cross Product.
cCaption('bao wants the 21 confirmed bookings with their city. an gets 168 rows.',130,{size:60,maxW:1300});
frame(150,260,1200,310,'editor','confirmed.sql');
lines(['SELECT b.id AS booking_id, c.name AS city','FROM bookings AS b, listings AS l, cities AS c','WHERE l.id = b.listing_id',"  AND b.status = 'confirmed';"],190,382,38,50);
ell(902,421,240,62,{stroke:BLUE,strokeWidth:3.4});
const box=(x,y,w,h,ls)=>{rect(x,y,w,h);lines(ls,x+w/2,y+55,40,52,'middle');};
highlight(475,663,330,56);
box(350,645,580,150,['Cross Product','168 rows']);
box(90,890,580,200,['Hash Join','bookings and listings','21 rows']);
box(830,890,440,200,['Table Scan','cities','8 rows']);
arrow([[380,882],[420,840],[500,803]],{strokeWidth:3});
arrow([[1050,882],[990,840],[860,803]],{strokeWidth:3});
text('21 x 8 = 168',990,730,48,'start');
rect(150,1140,1200,170,{stroke:GREY,strokeWidth:2.4});
lines(['JOIN listings AS l ON l.id = b.listing_id','JOIN cities AS c ON c.id = l.city_id'],190,1205,38,58);
curve([[1085,1225],[1105,1245],[1112,1252]],{strokeWidth:4});curve([[1112,1252],[1135,1215],[1170,1185]],{strokeWidth:4});
text('21 rows',1250,1236,40);
const gy=1890,s=0.52,head=gy-790*s;
person(130,gy,{s,mood:'unsure',look:1});
person(1370,gy,{s,pose:'think',mood:'happy',look:-1});
cLabel('bao',165,gy-220*s);
cLabel('an',1335,gy-220*s,{side:'left'});
cBubble('every booking is in all eight cities?',540,1455,{to:[165,head],size:46,maxW:540});
cBubble('i never said how cities connects.',925,1730,{to:[1330,head],size:46,maxW:420});
signature();
