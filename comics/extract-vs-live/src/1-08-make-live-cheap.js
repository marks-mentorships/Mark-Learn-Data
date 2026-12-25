// size: 1500x2000
// out: comics/extract-vs-live/images/1-08-make-live-cheap.png
// kit: tools/comic-kit.js
// Reader gets: point the live page at a small summary table (an aggregate) and it is quick again, but only as fresh as that table.
// clock face at x,y with radius r that shows h:m
const clockAt=(x,y,r,h,m=0)=>{ell(x,y,2*r,2*r,{strokeWidth:3.6,fill:'#fff',fillStyle:'solid'});
  const hand=(t,l,w)=>line(x,y,x+Math.sin(t)*l,y-Math.cos(t)*l,{strokeWidth:w,roughness:0.7});
  hand((h%12+m/60)/12*2*Math.PI,r*0.5,5);hand(m/60*2*Math.PI,r*0.78,3.6);};
// a wide warehouse: like cyl(), with a flatter lid of height e. rough.js draws a wide oval about 8% too narrow, hence 1.085
const wideCyl=(x,y,w,h,e)=>{const o={strokeWidth:3.6};ell(x+w/2,y+e/2,w*1.085,e,o);line(x,y+e/2,x,y+h-e/2,o);line(x+w,y+e/2,x+w,y+h-e/2,o);
  curve([[x,y+h-e/2],[x+w*0.25,y+h-e*0.08],[x+w/2,y+h],[x+w*0.75,y+h-e*0.08],[x+w,y+h-e/2]],o);};
cCaption('tuan\u2019s live page now reads\na small table, made at 6:00.',130,{size:60});
frame(100,310,500,360,'editor','the live page');text('241',345,535,130,'middle');text('bookings so far',350,625,46);
const s1=0.52,g1=715,h1=g1-790*s1;
person(1330,g1,{s:s1,mood:'unsure',look:-1});text('tuan',1330,g1+50,44);
cBubble('6 rows are easy to read. but it says 241 again!',920,440,{to:[1290,h1+55],size:46,maxW:420});
wideCyl(60,790,1380,760,120);
// the small table
arrow([[350,685],[346,800],[350,922]],{strokeWidth:5});
highlight(112,934,400,60);text('bookings_by_city',125,978,46,'start');
rect(110,1020,520,440,{strokeWidth:3.2});line(110,1088,630,1088,{strokeWidth:2.4});
text('city_name',135,1064,42,'start',GREY);text('total',605,1064,42,'end',GREY);
[['Hanoi',67],['Da Lat',47],['Hoi An',44],['Ho Chi Minh City',42],['Singapore',21],['Da Nang',20]].forEach(([c,n],i)=>{text(c,135,1136+i*58,42,'start');text(String(n),605,1136+i*58,42,'end');});
// made from the big one at 6:00
arrow([[960,1260],[810,1256],[650,1260]],{strokeWidth:5});clockAt(805,1155,60,6);text('6:00',805,1335,54);
text('bookings',985,978,46,'start');
rect(970,1020,390,440,{strokeWidth:3.2});line(970,1088,1360,1088,{strokeWidth:2.4});text('id',1000,1064,42,'start',GREY);text('city_name',1110,1064,42,'start',GREY);
text('243 rows',1165,1265,56);text('at 9:00',1165,1335,50);
text('a summary table, 6 rows',385,755,46,'start');text('the warehouse',850,868,50);
// an has the fix
const gy=1900,s=0.42,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});cLabel('an',210,gy-75);
cBubble('make it again every hour. then it is about one hour old at most.',760,1735,{to:[210,head+40],size:46,maxW:620});
signature();
