// size: 1500x2000
// out: comics/sql/images/4-05-running-total.png
// kit: tools/comic-kit.js
// Reader gets: SUM with ORDER BY inside OVER adds up everything from the first row to this one.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('is it growing? an adds each month to all the months before it.',130,{size:60,maxW:1300});
rect(60,260,330,120);text('monthly',225,335,48);
text('one row per month',430,335,40,'start',GREY);
text("date_trunc('month', created_at)",60,455,40,'start');
text('cuts 2020-01-31 14:29:00 down to 2020-01-01',60,510,38,'start',GREY);
frame(40,550,1420,330,'editor','growth.sql');
lines(['SELECT month, bookings,','       SUM(bookings) OVER (ORDER BY month) AS total_so_far','FROM monthly','ORDER BY month;'],80,672,38,52);
ell(736,711,370,60,{stroke:BLUE,strokeWidth:3.4});
text('this makes the total run',1000,825,38,'start',GREY);
curve([[985,815],[850,800],[740,747]],{stroke:GREY,strokeWidth:2.4});
const x=40,y=920,rh=62,cw=[280,210,300];
highlight(x+cw[0]+cw[1]+150,y+rh*6+5,142,rh-10);
tbl(x,y,cw,rh,[['month','bookings','total_so_far'],['2019-12-01','38','38'],['2020-01-01','47','85'],['2020-02-01','43','128'],['2020-03-01','35','163'],['2020-04-01','34','197'],['2020-05-01','43','240']],'lrr');
[38,85,128,163,197,240].forEach((v,i)=>{const bx=880+i*95,h=v*1.3,by=y+rh*7;
  rect(bx,by-h,75,h,{strokeWidth:2.8});text(String(v),bx+37,by-h-16,38);});
const gy=1890,s=0.54,head=gy-790*s;
person(130,gy,{s,mood:'happy',look:1});
person(1370,gy,{s,mood:'happy',look:-1});
cLabel('linh',165,gy-220*s);
cLabel('an',1335,gy-220*s,{side:'left'});
cBubble('240 is all of them!',520,1505,{to:[165,head],size:48,maxW:460});
cBubble('so the last row checks the whole query.',930,1720,{to:[1330,head],size:46,maxW:500});
signature();
