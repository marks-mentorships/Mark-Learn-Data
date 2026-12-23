// size: 1500x2000
// out: comics/sql/images/4-03-ties.png
// kit: tools/comic-kit.js
// Reader gets: ROW_NUMBER, RANK and DENSE_RANK differ only in how they treat equal values.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('two places in hoi an cost 38 dollars.\nthree functions, three ways to number them.',140,{size:60,maxW:1420});
const x=40,y=300,rh=80,cw=[490,170,290,180,290];
highlight(x+6,y+rh*2+4,1408,rh*2-8);
tbl(x,y,cw,rh,[['title','price','row_number','rank','dense_rank'],
  ['Lantern House','55.00','1','1','1'],['Rice Field Homestay','38.00','2','2','2'],
  ['Tailor Street Room','38.00','3','2','2'],['An Bang Tent','12.00','4','4','3']],'lrccc',44);
ell(x+490+170+290+90,y+rh*4+rh/2,90,66,{stroke:BLUE,strokeWidth:3.6});
text('always',845,755,38,'middle',GREY);text('different',845,801,38,'middle',GREY);
text('share,',1080,755,38,'middle',GREY);text('then skip',1080,801,38,'middle',GREY);
text('share,',1315,755,38,'middle',GREY);text('no gap',1315,801,38,'middle',GREY);
text('RANK() OVER (ORDER BY price_per_night DESC)',W/2,920,44);
lines(['ROW_NUMBER needs a tie-breaker:','ORDER BY price_per_night DESC, id'],W/2,1020,40,54,'middle',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1270,gy,{s,mood:'neutral',look:-1});
cLabel('an',280,gy-220*s);
cLabel('tuan',1220,gy-220*s,{side:'left'});
cBubble('two at number 2, and nobody at number 3?',440,1260,{to:[240,head],size:48,maxW:500});
cBubble('like a race. a tie takes two places.',1060,1260,{to:[1260,head],size:48,maxW:440});
signature();
