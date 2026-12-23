// size: 1500x2000
// out: comics/sql/images/4-10-the-report.png
// kit: tools/comic-kit.js
// Reader gets: a real report is small steps put together, and which city is best depends on what you count.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('linh\u2019s question again: which city is doing best? an uses everything at once.',130,{size:60,maxW:1300});
rect(40,260,640,180);text('paid_per_booking',360,315,44);
lines(['one row per booking, so','no booking counts twice'],360,370,38,46,'middle',GREY);
rect(820,260,640,180);text('per_city',1140,315,44);
lines(['LEFT JOIN from cities,','so all 8 stay'],1140,370,38,46,'middle',GREY);
arrow([[690,350],[745,344],[808,350]],{strokeWidth:2.8});
arrow([[1140,448],[1134,470],[1140,494]],{strokeWidth:2.8});
frame(40,500,1420,360,'editor','report.sql');
lines(['SELECT city, bookings, paid_revenue,','       RANK() OVER (ORDER BY paid_revenue DESC)','         AS revenue_rank','FROM per_city','ORDER BY revenue_rank, city;'],80,620,38,50);
const x=40,y=890,rh=52,cw=[360,200,290,280];
highlight(x+6,y+rh+3,cw[0]+cw[1]+cw[2]+cw[3]-12,rh-6);
tbl(x,y,cw,rh,[['city','bookings','paid_revenue','revenue_rank'],
  ['Da Nang','42','8357.80','1'],['Da Lat','36','5806.50','2'],['Hanoi','43','5549.45','3'],['Ho Chi Minh City','31','4290.00','4'],
  ['Hoi An','32','3989.00','5'],['Hue','20','3067.90','6'],['Hai Phong','0','0.00','7'],['Sa Pa','0','0.00','7']],'lrrr');
ell(x+cw[0]+cw[1]-40,y+3*rh+rh/2,80,50,{stroke:BLUE,strokeWidth:3.4});
const g={stroke:GREY,strokeWidth:2.4};
lines(['bookings:','without the','cancelled ones'],1200,945,38,46,'start',GREY);
lines(['equal, so they','share a rank'],1200,1290,38,46,'start',GREY);
curve([[1178,1260],[1192,1310],[1178,1358]],g);
const gy=1890,s=0.5,head=gy-790*s;
person(130,gy,{s,mood:'happy',look:1});
person(1370,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('linh',165,gy-220*s);
cLabel('an',1335,gy-220*s,{side:'left'});
cBubble('hanoi has more bookings, but da nang earns more?',550,1530,{to:[165,head],size:44,maxW:430});
cBubble('yes. so tell me which best you mean.',930,1760,{to:[1330,head],size:44,maxW:400});
signature();
