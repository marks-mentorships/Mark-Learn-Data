// size: 1500x2000
// out: comics/sql/images/4-06-the-row-before.png
// kit: tools/comic-kit.js
// Reader gets: LAG reads the value from the row before, so you can compare a month with the last one.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('a total only goes up. to see a bad month, compare it with the month before.',130,{size:60,maxW:1300});
text('LAG(bookings) OVER (ORDER BY month) AS previous',W/2,330,44);
const x=60,y=380,rh=88,cw=[340,300,300];
highlight(x+cw[0]+cw[1]+80,y+rh+10,140,rh-20);
tbl(x,y,cw,rh,[['month','bookings','previous'],['2019-12-01','38','NULL'],['2020-01-01','47','38'],['2020-02-01','43','47'],['2020-03-01','35','43'],['2020-04-01','34','35'],['2020-05-01','43','34']],'lcc',44);
for(let i=1;i<6;i++){const y1=y+rh*i+rh/2;
  arrow([[x+cw[0]+185,y1+6],[x+cw[0]+300,y1+rh/2],[x+cw[0]+cw[1]+95,y1+rh-8]],{stroke:i==1?BLUE:GREY,strokeWidth:i==1?3.6:2.4});}
lines(['no row before:','NULL'],1045,y+rh+40,40,50,'start',GREY);
line(1010,y+rh*1.5,1030,y+rh*1.5,{stroke:GREY,strokeWidth:2.4});
text('january: 100 x (47 - 38) / 38 = 23.7 percent more',W/2,1095,42);
text('divide by the old number',W/2,1155,38,'middle',GREY);
const gy=1890,s=0.52,head=gy-790*s;
person(130,gy,{s,mood:'unsure',look:1});
person(1370,gy,{s,mood:'neutral',look:-1});
cLabel('bao',165,gy-220*s);
cLabel('an',1335,gy-220*s,{side:'left'});
cBubble('february, march, april: down each time.',540,1345,{to:[165,head],size:46,maxW:520});
cBubble('and may went up again, from 34 to 43.',880,1690,{to:[1330,head],size:46,maxW:520});
signature();
