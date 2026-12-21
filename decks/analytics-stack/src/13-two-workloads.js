// size: 2000x1125
// out: decks/analytics-stack/images/13-two-workloads.png
// Reader gets: the app asks many tiny questions about one row, analytics asks a few heavy questions about millions of rows.
const tbl=(x,y,cw,rh,rows)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.72,38,'middle',i==0?GREY:INK);c+=cw[j];});});};
text('OLTP vs OLAP: two kinds of questions',1000,115,80);
const L=200,R=1180;
line(1000,190,996,1000,{strokeWidth:2.4,stroke:GREY});
text('transactional (OLTP)',L+275,235,58); text('the app',L+275,288,40,'middle',GREY);
cyl(R-60,175,70,92); text('analytical (OLAP)',R+300,235,58); text('the warehouse',R+300,288,40,'middle',GREY);
highlight(R-20,318,640,190);
lines(['select *','from products','where id = 123'],L,365,42,55);
lines(['select category, count(*)','from products','group by 1'],R,365,42,55);
const hd=['id','name','category','price'], cw=[90,130,200,130], rh=60;
// left: one row, every column
tbl(L,560,cw,rh,[hd,['122','lamp','home','30'],['123','mug','kitchen','8'],['124','pan','kitchen','25'],['125','desk','home','90']]);
rect(L-6,560+2*rh-2,562,rh+4,{strokeWidth:3});
// right: every row, one column
tbl(R,560,cw,rh,[hd,['122','lamp','home','30'],['123','mug','kitchen','8'],['124','pan','kitchen','25'],['\u22EE','','','']]);
rect(R+90+130-4,556,208,rh*5+8,{strokeWidth:3});
lines(['1 row, all columns','milliseconds','many tiny queries'],L,925,42,58);
lines(['millions of rows, few columns','seconds to minutes','a few heavy queries'],R,925,42,58);
signature();
