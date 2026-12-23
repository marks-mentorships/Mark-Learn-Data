// size: 1500x2000
// out: comics/data-modeling/images/1-07-facts-and-dimensions.png
// kit: tools/comic-kit.js
// Reader gets: a fact table holds what happened with its numbers, and a dimension holds who, what and where.
const tblQ=(x,y,cols,rows,sz=38,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let px=x;cols.forEach((c,i)=>{const end=c[2]==='end',tx=end?px+c[1]-16:px+16,an=end?'end':'start';
    text(c[0],tx,y+rh*0.68,sz,an,GREY);rows.forEach((r,j)=>text(String(r[i]),tx,y+rh*(j+1)+rh*0.68,sz,an,r[i]==='...'?GREY:INK));px+=c[1];});
  return y+h;};
cCaption('an sorts booking 44 into two kinds of table.',150,{size:64,maxW:1100});
text('fct_bookings',90,350,50,'start');text('one row per booking',1395,350,40,'end',GREY);
highlight(1198,446,190,64);
tblQ(90,375,[['booking_id',215,'end'],['guest_id',170,'end'],['listing_id',200,'end'],['booked_on',230],['state',250],['amount_vnd',240,'end']],
  [[44,5,2,'2020-01-04','checked_out','1,500,000']],38,70);
text('fact: it happened',1395,580,46,'end');
line(390,518,300,672,{strokeWidth:3});line(575,518,880,672,{strokeWidth:3});
text('dim_guest',30,725,48,'start');text('one row per guest',30,775,38,'start',GREY);
tblQ(30,800,[['guest_id',170,'end'],['full_name',190],['country_name',290]],[[5,'Jia Koh','Singapore']],38,70);
text('dim_listing',710,725,48,'start');text('one row per listing',710,775,38,'start',GREY);
tblQ(710,800,[['listing_id',175,'end'],['title',330],['city_name',200],['...',60]],[[2,'Lake View Studio','Hanoi','...']],38,70);
text('dimension: it describes',750,993,44);
const gy=1870,s=0.5,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1270,gy,{s,mood:'happy',look:-1});
cBubble('a booking happens. a guest just is.',390,1210,{to:[235,head-6],size:46,maxW:420});
cBubble('events go in the middle. descriptions go around them.',1070,1210,{to:[1270,head-6],size:46,maxW:500});
cLabel('tuan',230+80*s,gy-300*s);cLabel('an',1270-80*s,gy-300*s,{side:'left'});
signature();
