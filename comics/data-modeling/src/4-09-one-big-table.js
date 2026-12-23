// size: 1500x2000
// out: comics/data-modeling/images/4-09-one-big-table.png
// kit: tools/comic-kit.js
// Reader gets: one big table is fine for readers who do not join, if it is built from the star, but things that never happened are not in it.
cCaption('hoa wants no joins at all. an makes one wide table from the star.',120,{size:60,maxW:1100});
// the small star
const F9=[420,450];
[[420,330],[230,580],[650,580]].forEach(([x,y])=>line(F9[0],F9[1],x,y,{strokeWidth:2.8}));
[['fct_bookings',420,450,300],['dim_date',420,325,240],['dim_guest',185,580,260],['dim_listing_history',600,580,420]].forEach(([n,x,y,w])=>{
  rect(x-w/2,y-38,w,76,{strokeWidth:2.8,fill:'#fff',fillStyle:'solid'});text(n,x,y+13,38);});
arrow([[588,445],[850,500],[880,690]],{stroke:BLUE,strokeWidth:4});
highlight(575,706,350,66);
text('obt_bookings',750,755,52);text('one row per booking',750,808,38,'middle',GREY);
const cols=[['booking_id',215,'44'],['booked_on',225,'2020-01-04'],['guest_country',285,'Singapore'],['city_name',210,'Hanoi'],['room_type',240,'entire home'],['amount_vnd',230,'1,500,000'],['...',50,'...']];
rect(20,835,1460,140);line(20,905,1480,905,{strokeWidth:2.4});
let px=22;cols.forEach(([h,w,v])=>{text(h,px+12,885,38,'start',GREY);text(v,px+12,955,38,'start',h==='...'?GREY:INK);px+=w;});
[['23, Hidden Alley',300],['24, Blue Door',800]].forEach(([n,x])=>{rect(x,998,400,90,{stroke:GREY,strokeLineDash:[14,12],roughness:0.8});text(n,x+200,1058,42);});
text('never booked by june 30, so not in the table',750,1135,40);
text('obt = one big table',60,1190,38,'start',GREY);text('wrong value? fix the star and rebuild',1440,1190,38,'end',GREY);
const gy=1880,s=0.5,head=gy-790*s;
person(200,gy,{s,mood:'happy',look:1});
person(1300,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('one table. i can use this in a spreadsheet.',480,1335,{to:[215,head-6],size:46,maxW:560});
cBubble('good. but don\u2019t count our homes with it.',930,1630,{to:[1245,head+30],size:44,maxW:420});
cLabel('hoa',200+75*s,gy-200*s);cLabel('an',1300-75*s,gy-200*s,{side:'left'});
signature();
