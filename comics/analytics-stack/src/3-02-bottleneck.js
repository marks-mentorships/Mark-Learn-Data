// size: 1500x2000
// out: comics/analytics-stack/images/3-02-bottleneck.png
// kit: tools/comic-kit.js
// Reader gets: with the data in one warehouse, every question goes through an, who alone knows which table answers it, so requests wait for days.
cCaption('the data sits in one warehouse now.\nso everyone asks an for numbers.',150,{size:64});
const gy=1700,s=0.72,head=gy-790*s;
person(260,gy,{s,pose:'rest',mood:'happy',look:1});
person(760,gy,{s,pose:'think',mood:'unsure',look:1});
cBubble('sales commission for bookings in this region?',330,470,{to:[270,head-10],size:48,maxW:400});
// an's thought: the mapping that only lives in an's head (drawn by hand so the swipe sits under the ink)
const tcx=900,tcy=790,tw=1000,th=460,[ttx,tty]=[790,head-10];
ell(tcx,tcy,tw,th,{fill:'#fff',fillStyle:'solid',strokeWidth:3});
{const a=Math.atan2((tty-tcy)/(th/2),(ttx-tcx)/(tw/2)),ex=tcx+Math.cos(a)*tw/2,ey=tcy+Math.sin(a)*th/2;
  [[0.2,34],[0.5,24],[0.8,15]].forEach(([f,r])=>ell(ex+(ttx-ex)*f,ey+(tty-ey)*f,r,r*0.85,{strokeWidth:2.4}));}
highlight(550,645,700,270);
text('commission = 5% of closed deals',900,700,44);
arrow([[900,718],[906,748],[900,778]],{strokeWidth:2.6});
text('closed_deals',900,830,46);
text('(amount, months, payment_received)',900,888,40);
// the queue of requests
text('waits days',1235,1160,48);
[['bookings by city?',1040,1200],['revenue by month?',1070,1310],['is it growing?',1040,1420]].forEach(([q,x,y])=>{
  rect(x,y,380,84,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});text(q,x+190,y+56,40);});
arrow([[1025,1350],[940,1338],[850,1352]],{stroke:BLUE,strokeWidth:3.4});
text('linh',260,gy+95,56);text('an',760,gy+95,56);
text('if an leaves, the mapping leaves too.',700,1890,46,'middle',GREY);
signature();
