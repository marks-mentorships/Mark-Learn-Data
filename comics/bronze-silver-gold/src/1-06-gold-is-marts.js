// size: 1500x2000
// out: comics/bronze-silver-gold/images/1-06-gold-is-marts.png
// kit: tools/comic-kit.js
// Reader gets: gold, or marts, holds facts, dimensions and totals, shaped for the people who ask.
// rack(x,y,w,hs): two posts and one board per height in hs, from top to bottom. Returns the top y of every board.
const rack=(x,y,w,hs)=>{const h=hs.reduce((a,b)=>a+b,0);
  [x,x+w-24].forEach(px=>rect(px,y-40,24,h+100,{strokeWidth:3}));let by=y;
  return hs.map(v=>{by+=v;rect(x-22,by,w+44,24,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});return by;});};
cCaption('the top shelf is gold.\nhere is the table that linh asked for.',130,{size:62,maxW:1300});
const [b]=rack(50,330,1400,[950]);
const x=110,y=405,cols=[['city',30,'start'],['revenue',600,'end'],['ads',900,'end'],['after ads',1250,'end']];
text('city_month',x,y-38,52,'start');text('march 2020, cities with ads',x+1280,y-38,44,'end',GREY);
highlight(x+12,y+304,1256,92);
rect(x,y,1280,410,{strokeWidth:3.4});line(x,y+90,x+1280,y+90,{strokeWidth:2.6});
cols.forEach(([h,dx,a],i)=>{text(h,x+dx,y+60,46,a,GREY);
  [['Hoi An','41,500,000','3,000,000','38,500,000'],['Hanoi','37,700,000','6,000,000','31,700,000'],['Da Nang','28,450,000','4,500,000','23,950,000']].forEach((r,j)=>text(r[i],x+dx,y+163+j*102,56,a));});
[[322,'fct_bookings','one row per booking'],[750,'fct_ads','one row per ad'],[1178,'dim_city','one row per city']].forEach(([cx,n,t],i)=>{
  rect(cx-204,b-175,408,175,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text(n,cx,b-105,50);text(t,cx,b-40,38,'middle',GREY);
  arrow([[cx,b-255],[cx+6,b-350],[[520,750,980][i],y+428]],{strokeWidth:3.4});});
text('facts: what happened',540,b-200,44);text('a dimension: where',1170,b-200,44);
text('in VND. revenue = finished stays, by month of check-in',750,b+95,42,'middle',GREY);
const gy=1890,k=0.55;
person(290,gy,{s:k,look:1,mood:'happy'});cLabel('linh',335,gy-105);
cBubble('that is my number.\none table is enough.',850,1600,{to:[345,gy-385],size:52,maxW:600});
signature();
