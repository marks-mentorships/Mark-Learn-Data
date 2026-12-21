// size: 1500x2000
// out: comics/analytics-stack/images/3-04-model-vs-table.png
// kit: tools/comic-kit.js
// Reader gets: a model is a query over a stored table plus meaning (a description, a join, custom fields), so a cancelled booking shows 0 nights even though the table says 2.
// tbl3(x,y,cols,rows,{size,rh}): sketched table, cols = [[name,width],...]; returns the bottom y
const tbl3=(x,y,cols,rows,o={})=>{const sz=o.size||40,rh=o.rh||Math.round(sz*1.6),w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach((c,i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.6,stroke:GREY,roughness:0.8});
    text(c[0],cx+14,y+rh*0.7,sz,"start",GREY);rows.forEach((r,j)=>text(String(r[i]),cx+14,y+rh*(j+1)+rh*0.7,sz,"start"));cx+=c[1];});
  return y+h;};
cCaption('a model is not a table.\nit is a query plus meaning.',150,{size:64});
// the physical table
text('homestay.bookings',180,330,46,'start');text('physical table',1320,330,40,'end',GREY);
tbl3(180,350,[['id',70],['listing_id',210],['adults',140],['children',180],['babies',150],['nights',140],['state',250]],
  [[1,7,2,1,0,3,'checked_out'],[2,9,1,0,0,2,'cancelled']],{size:38,rh:62});
arrow([[750,544],[756,566],[750,590]],{strokeWidth:2.6});
// the model card
rect(130,596,1240,460,{strokeWidth:3});
text('model: homestay_bookings',170,656,48,'start');
text('select * from homestay.bookings',170,716,40,'start');
line(130,741,1370,741,{strokeWidth:2});
text('description: one row per booking',170,796,40,'start');
text('relationship: listing_id -> homestay_listings',170,852,40,'start');
line(130,876,1370,876,{strokeWidth:2});
text('custom fields',170,924,38,'start',GREY);
highlight(150,942,1200,104);
text('total_guests = adults + children + babies',170,982,38,'start');
text("nights_stayed = if state = 'checked_out' then nights else 0",170,1032,38,'start');
// what people get through the model
arrow([[750,1062],[744,1250],[750,1440]],{strokeWidth:2.6});
text('via the model',730,1420,40,'end',GREY);
tbl3(440,1460,[['id',80],['total_guests',260],['nights_stayed',280]],[[1,3,3],[2,1,0]],{size:38,rh:62});
const gy=1870,s=0.6,head=gy-790*s;
person(220,gy,{s,pose:'think',mood:'unsure',look:1});
person(1280,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('the table says row 2\nstayed 2 nights.',360,1185,{to:[225,head-6],size:44,maxW:480});
cBubble('it was cancelled. the model says 0.',1175,1185,{to:[1275,head-6],size:44,maxW:420});
cLabel('tuan',170,1700,{side:'left'});cLabel('an',1330,1700);
signature();
