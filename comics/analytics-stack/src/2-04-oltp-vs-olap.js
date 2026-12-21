// size: 1500x2000
// out: comics/analytics-stack/images/2-04-oltp-vs-olap.png
// kit: tools/comic-kit.js
// Reader gets: the app asks tiny one-row questions (OLTP) while analysis scans one column over many rows (OLAP), so they need different databases.
const tbl=(x,y,cw,rh,rows)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.72,38,'middle',i==0?GREY:INK);c+=cw[j];});});};
cCaption('a shop\u2019s products table gets two very different kinds of questions',150,{size:62});
text('OLTP: the app',330,350,52); text('OLAP: the warehouse',1120,350,52);
highlight(800,385,580,180);                         // the analytical question
const code=(arr,x,y)=>arr.forEach((s,i)=>text(s,x,y+i*54,42,'start'));
code(['select *','from products','where id = 123'],110,430);
code(['select category, count(*)','from products','group by 1'],820,430);
const cw=[90,130,200,130], rh=62, tx=W/2-275, ty=650;
tbl(tx,ty,cw,rh,[['id','name','category','price'],['122','lamp','home','30'],['123','mug','kitchen','8'],['124','pan','kitchen','25'],['125','desk','home','90']]);
rect(tx-10,ty+2*rh-3,570,rh+6,{strokeWidth:3});                       // one row, every column
rect(tx+220-6,ty-10,212,rh*5+20,{strokeWidth:3});                      // every row, one column
arrow([[230,600],[260,760],[tx-20,ty+2.5*rh]],{strokeWidth:2.8});
arrow([[1100,600],[1040,630],[tx+330,ty-18]],{strokeWidth:2.8});
const gy=1870,s=0.62,head=gy-790*s;
person(300,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1200,gy,{s,pose:'think',mood:'happy',look:-1});
cLabel('tuan',255,gy-230,{side:'left'}); cLabel('an',1245,gy-230);
cBubble('one row, all columns, in milliseconds.',400,1140,{to:[310,head],size:46,maxW:440});
cBubble('millions of rows, one column. a minute is fine.',1100,1140,{to:[1190,head],size:46,maxW:440});
signature();
