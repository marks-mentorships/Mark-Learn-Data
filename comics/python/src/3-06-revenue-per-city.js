// size: 1500x2000
// out: comics/python/images/3-06-revenue-per-city.png
// kit: tools/comic-kit.js
// Reader gets: groupby puts rows with the same value together, and agg makes one result row per group.
const cd3=(arr,x,y,sz=38,lh=50)=>arr.forEach((s,i)=>{const b=s.trimStart();text(b,x+(s.length-b.length)*sz*0.55,y+i*lh,sz,'start');});
const tb3=(xs,y,rows,sz=38,lh=55,color=INK)=>{rows.forEach((r,j)=>r.forEach((c,i)=>text(c,xs[i],y+j*lh+(j?8:0),sz,'middle',color)));};
cCaption('now an can answer linh.\nall confirmed bookings, one row per city.',140,{size:60});
highlight(270,935,960,58);
frame(40,290,1420,460,'editor');
cd3(['confirmed = joined[joined["status"] == "confirmed"]','totals = confirmed.groupby("city", as_index=False).agg(','    stays=("booking_id", "count"),','    revenue_vnd=("amount_vnd", "sum"),',')','totals = totals.sort_values("revenue_vnd", ascending=False)'],75,410,38,54);
text('SUM(amount_vnd) AS revenue_vnd',828,572,38,'start',GREY);line(815,560,780,562,{stroke:GREY,strokeWidth:2});
text('Revenue per city',750,840,50);
tb3([420,750,1060],905,[['city','stays','revenue_vnd'],['Da Nang','114','367880000'],['Hoi An','82','324400000'],['Hanoi','97','274400000'],['Hue','93','238880000'],['Sa Pa','67','221680000']],44,66);
line(290,925,1210,925,{strokeWidth:2.8});
const gy=1900,s=0.55,head=gy-790*s;
person(200,gy,{s,mood:'happy',look:1});person(1180,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('so da nang, not hanoi?',560,1390,{to:[235,head],size:46,maxW:380});
cBubble('da nang. and i can show you every step.',720,1690,{to:[1130,head+40],size:44,maxW:440});
cLabel('linh',200+75*s,gy-300*s);cLabel('an',1180-75*s,gy-300*s,{side:'left'});
signature();
