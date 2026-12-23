// size: 1500x2000
// out: comics/python/images/3-02-dataframe.png
// kit: tools/comic-kit.js
// Reader gets: a DataFrame is a whole table in one variable, and one line of math works on every row.
const cd3=(arr,x,y,sz=38,lh=50)=>arr.forEach((s,i)=>{const b=s.trimStart();text(b,x+(s.length-b.length)*sz*0.55,y+i*lh,sz,'start');});
const tb3=(xs,y,rows,sz=38,lh=55,color=INK)=>{rows.forEach((r,j)=>r.forEach((c,i)=>text(c,xs[i],y+j*lh+(j?8:0),sz,'middle',color)));};
cCaption('600 bookings in one variable.\nand no loop.',160,{size:64});
highlight(1090,900,300,295);
frame(60,300,970,540,'editor');
cd3(['import pandas as pd','','bookings = pd.read_csv(','    "data/bookings.csv", parse_dates=["check_in"]',')','print(bookings.shape)','bookings["price_per_night"] = (','    bookings["amount_vnd"] / bookings["nights"]',')'],90,420,38,48);
frame(1060,520,380,160,'terminal');text('(600, 8)',1090,647,42,'start');
text('rows, columns',1250,735,40,'middle',GREY);
const xs=[175,420,615,840,1240];
tb3(xs,945,[['booking_id','check_in','nights','amount_vnd','price_per_night'],
 ['B0001','2026-01-18','3','4950000','1650000.0'],['B0002','2026-03-01','10','17700000','1770000.0'],
 ['B0003','2026-02-11','3','2760000','920000.0'],['B0004','2026-06-24','2','1880000','940000.0']],38,58);
line(70,965,1390,965,{strokeWidth:2.6});
text('... 596 more rows',420,1235,40,'middle',GREY);
const gy=1900,s=0.55,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});person(1200,gy,{s,look:-1});
cBubble('one line, and every row has a price per night.',595,1365,{to:[205,head],size:44,maxW:560});
cBubble('you talk to the column now, not to the row.',695,1650,{to:[1150,head+40],size:44,maxW:460});
cLabel('an',170+75*s,gy-300*s);cLabel('tuan',1200-75*s,gy-300*s,{side:'left'});
signature();
