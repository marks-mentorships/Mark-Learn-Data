// size: 1500x2000
// out: comics/csv-vs-parquet/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: a CSV keeps the bookings as lines of text that people can read. Parquet keeps the same bookings as packed columns, made for engines.
text('CSV vs Parquet',W/2,270,170);
text('the same bookings. who will read them?',W/2,405,60);
const R=[[41,4,'ios',5400000],[42,5,'web',3000000],[43,5,'web',3000000],[44,1,'web',1500000],[45,3,'ios',1800000],[46,6,'web',6600000],[47,3,'android',2400000],[48,2,'android',2800000]];
// the sheet: one line of text per booking, with a folded corner
const x=70,y=560,w=600,h=760;
add(rc.polygon([[x,y],[x+w-70,y],[x+w,y+70],[x+w,y+h],[x,y+h]],O({strokeWidth:4})));line(x+w-70,y,x+w-70,y+70,{strokeWidth:3});line(x+w-70,y+70,x+w,y+70,{strokeWidth:3});
text('id,nights,platform,amount_vnd',x+28,y+118,38,'start',GREY);
R.forEach((r,i)=>text(r.join(','),x+28,y+196+i*70,48,'start'));
// the chest: two shelves, four drawers on each, a list at the bottom
const X=750,cw=[110,120,190,260],top0=y,rh=335;
highlight(X+420+10,y+12,240,rh*2-24);
rect(X,y,680,h,{strokeWidth:4.5});
[1,2].forEach(k=>line(X,y+k*rh,X+680,y+k*rh,{strokeWidth:3.4}));
let cx=X;cw.forEach((c,j)=>{if(j)line(cx,y,cx,y+2*rh,{strokeWidth:2.6});
  R.forEach((r,i)=>text(String(r[j]),cx+c/2,y+62+(i%4)*62+(i>3?rh:0),44));
  [0,1].forEach(k=>ell(cx+c/2,y+rh*(k+1)-34,30,20,{strokeWidth:2.6}));cx+=c;});
text('what is where',X+340,y+2*rh+60,44,'middle',GREY);
text('bookings.csv',x+w/2,y-32,54);text('bookings.parquet',X+340,y-32,54);
person(370,1860,{s:0.58,look:0,mood:'happy'});
const f=frame(890,1480,400,300,'terminal');text('sum of',1090,f+90,54);text('amount_vnd',1090,f+160,54);
arrow([[1300,1222],[1318,1350],[1200,1465]],{strokeWidth:3.6});
signature();
