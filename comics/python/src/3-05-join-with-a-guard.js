// size: 1500x2000
// out: comics/python/images/3-05-join-with-a-guard.png
// kit: tools/comic-kit.js
// Reader gets: merge is JOIN, and validate stops the script when a repeated key would multiply your rows.
const cd3=(arr,x,y,sz=38,lh=50)=>arr.forEach((s,i)=>{const b=s.trimStart();text(b,x+(s.length-b.length)*sz*0.55,y+i*lh,sz,'start');});
const tb3=(xs,y,rows,sz=38,lh=55,color=INK)=>{rows.forEach((r,j)=>r.forEach((c,i)=>text(c,xs[i],y+j*lh+(j?8:0),sz,'middle',color)));};
cCaption('a booking knows its listing, not its city.\nso an joins the two tables.',140,{size:60,maxW:1400});
highlight(125,968,560,52);
tb3([230,450],340,[['booking_id','listing_id'],['B0001','L12'],['B0002','L10'],['B0003','L15']],38,50);line(130,357,550,357,{strokeWidth:2.6});
tb3([1050,1270],340,[['listing_id','city'],['L12','Hoi An'],['L10','Sa Pa'],['L15','Sa Pa']],38,50);line(950,357,1360,357,{strokeWidth:2.6});
arrow([[300,515],[340,590],[440,640]]);arrow([[1160,515],[1140,600],[1060,640]]);
tb3([550,750,950],580,[['booking_id','listing_id','city'],['B0001','L12','Hoi An'],['B0002','L10','Sa Pa'],['B0003','L15','Sa Pa']],38,50);line(550-90,597,1040,597,{strokeWidth:2.6});
frame(60,790,790,340,'editor');
cd3(['joined = bookings.merge(','    listings, on="listing_id", how="left",','    validate="many_to_one",',')','print(len(bookings), len(joined))'],90,910,38,48);
frame(60,1140,330,140,'terminal');text('600 600',90,1252,40,'start');
rect(890,790,560,400,{strokeWidth:3});
lines(['if L12 is in listings twice:'],920,850,40);
text('without validate:',920,925,40,'start');text('623 rows',990,990,40,'start');text(', no error',1188,990,40,'start');
lines(['with validate: MergeError,','and it stops'],920,1085,40,55);
ell(1075,975,220,80,{stroke:BLUE,strokeWidth:3.6});
const gy=1900,s=0.52,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});person(1200,gy,{s,look:-1});
cBubble('623? we only have 600 bookings.',530,1400,{to:[205,head],size:44,maxW:400});
cBubble('one repeated listing. revenue grows and nobody notices.',660,1710,{to:[1150,head+40],size:44,maxW:540});
cLabel('an',170+75*s,gy-300*s);cLabel('tuan',1200-75*s,gy-300*s,{side:'left'});
signature();
