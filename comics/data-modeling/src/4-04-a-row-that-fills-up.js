// size: 1500x2000
// out: comics/data-modeling/images/4-04-a-row-that-fills-up.png
// kit: tools/comic-kit.js
// Reader gets: an accumulating snapshot has one row per booking with one date per step, and the row fills up as the steps happen.
cCaption('bao asks where bookings get stuck.\nan gives each booking one row for its whole life.',120,{size:60,maxW:1200});
text('fct_booking_lifecycle',750,385,50);
const cx44=i=>398+i*236;
['booked','confirmed','checked in','checked out','cancelled'].forEach((h,i)=>text(h,cx44(i),465,38,'middle',GREY));
line(40,490,1460,490,{strokeWidth:2.4});
const row44=(vals,y)=>vals.forEach((v,i)=>{if(v){rect(cx44(i)-102,y-48,204,72,{strokeWidth:2.2});text(v,cx44(i),y+2,44);}else rect(cx44(i)-102,y-48,204,72,{stroke:GREY,strokeWidth:1.8});});
highlight(cx44(3)-88,747,176,62);
text('booking 44',40,540,40,'start');
[['january 4',['01-04','01-04','','','']],['january 14',['01-04','01-04','01-14','','']],['january 15',['01-04','01-04','01-14','01-15','']]].forEach(([d,v],j)=>{
  const y=610+j*90+(j===2?0:0);text(d,60,y+2,40,'start',GREY);row44(v,y);});
text('booking 45',40,935,40,'start');row44(['01-08','','','','01-09'],1010);
text('all dates are 2020',60,1110,38,'start',GREY);text('empty = NULL: it did not happen',1440,1110,38,'end',GREY);
const gy=1880,s=0.5,head=gy-790*s;
person(250,gy,{s,mood:'happy',look:1});
person(1270,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('booking 45 stopped early.',340,1270,{to:[265,head],size:48,maxW:380});
cBubble('yes, cancelled after a day. and i can see the empty steps.',940,1315,{to:[1225,head],size:44,maxW:480});
cLabel('bao',250-75*s,gy-200*s,{side:'left'});cLabel('an',1270+75*s,gy-200*s);
signature();
