// size: 2000x1125
// out: decks/analytics-stack/images/10-row-vs-column.png
// Reader gets: a column store keeps each column together, so sum(amount) reads only the amount strip.
const tbl=(x,y,cw,rh,rows)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.72,38,'middle',i==0?GREY:INK);c+=cw[j];});});};
text('row storage vs column storage',1000,115,80);
highlight(1480,598,350,118); highlight(310,342,170,308);
text('orders',60,305,44,'start');
tbl(60,330,[80,170,170],62,[['id','city','amount'],['1','hanoi','20'],['2','hcmc','35'],['3','hanoi','15'],['4','danang','30']]);
arrow([[500,420],[540,360],[600,320]],{strokeWidth:2.6});
arrow([[500,560],[540,620],[600,650]],{strokeWidth:2.6});
// row store
text('row store',620,235,52,'start');
[['1  hanoi  20'],['2  hcmc  35'],['3  hanoi  15'],['4  danang  30']].forEach((r,i)=>{rect(620+i*320,262,300,100);text(r[0],770+i*320,326,40);});
text('must read whole rows',620,425,40,'start',GREY);
// column store
text('column store',620,525,52,'start');
text('id',720,590,38,'middle',GREY); text('city',1155,590,38,'middle',GREY); text('amount',1655,590,38,'middle',GREY);
rect(620,605,200,100); text('1  2  3  4',720,670,40);
rect(860,605,590,100); text('hanoi  hcmc  hanoi  danang',1155,670,40);
rect(1490,605,330,100); text('20  35  15  30',1655,670,40);
text('split across machines',720,775,38,'middle',GREY);
text('compresses well',1155,775,38,'middle',GREY);
text('select sum(amount) = 100',1655,880,42);
arrow([[1655,835],[1665,790],[1655,730]],{stroke:BLUE,strokeWidth:3.2});
text('reads only this strip',1655,940,40,'middle',GREY);
signature();
