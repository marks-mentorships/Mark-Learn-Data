// size: 1500x2000
// out: comics/analytics-stack/images/2-05-row-vs-column.png
// kit: tools/comic-kit.js
// Reader gets: a row store keeps each order whole, a column store keeps each column together, so sum(amount) reads only one strip.
const tbl=(x,y,cw,rh,rows)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.72,38,'middle',i==0?GREY:INK);c+=cw[j];});});};
cCaption('inside the warehouse, an finds the data stored by column, not by row',150,{size:62});
const sTop=390, bh=290;
highlight(1182,sTop-8,166,bh+16);                    // the only strip sum(amount) reads
text('orders',60,350,44,'start');
tbl(60,370,[70,170,150],58,[['id','city','amount'],['1','hanoi','20'],['2','hcmc','35'],['3','hanoi','15'],['4','danang','30']]);
// row store: each order kept whole
text('row store',650,350,46);
['1  hanoi  20','2  hcmc  35','3  hanoi  15','4  danang  30'].forEach((r,i)=>{rect(500,sTop+i*76,300,62);text(r,650,sTop+i*76+44,40);});
text('reads whole rows',650,745,40,'middle',GREY);
// column store: each column kept together
text('column store',1100,350,46);
[[860,90,'id',['1','2','3','4']],[965,210,'city',['hanoi','hcmc','hanoi','danang']],[1190,150,'amount',['20','35','15','30']]].forEach(([x,w,h,v])=>{
  rect(x,sTop,w,bh); text(h,x+w/2,sTop+48,38,'middle',GREY); v.forEach((s,i)=>text(s,x+w/2,sTop+110+i*54,40));});
arrow([[1265,790],[1275,740],[1265,692]],{stroke:BLUE,strokeWidth:3.2});
text('select sum(amount) = 100',1150,840,44);
const gy=1870,s=0.64,head=gy-790*s;
person(300,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1200,gy,{s,pose:'think',mood:'happy',look:-1});
cLabel('tuan',255,gy-230,{side:'left'}); cLabel('an',1245,gy-230);
cBubble('my app db keeps each row whole. great for one booking.',400,1120,{to:[310,head],size:46,maxW:440});
cBubble('so a sum reads one strip, not every row.',1090,1120,{to:[1190,head],size:46,maxW:440});
signature();
