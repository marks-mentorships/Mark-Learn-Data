// size: 1500x2000
// out: comics/snowflake/images/2-03-flatten.png
// kit: tools/comic-kit.js
// Reader gets: FLATTEN turns a list inside one row into one row per item.
const tb=(x,y,cw,rh,rows,sz=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.7,sz,'middle',i==0?GREY:INK);c+=cw[j];});});};
cCaption('order 3 has two items inside one row. an wants one row per item.',150,{size:60,maxW:1300});
rect(150,310,1200,100,{strokeWidth:3}); line(430,310,430,410,{strokeWidth:1.8,stroke:GREY}); line(670,310,670,410,{strokeWidth:1.8,stroke:GREY});
text('order 3',290,375,44); text('placed',550,375,44); text('[ SKU-105, SKU-368 ]',1010,375,44);
arrow([[520,420],[528,480],[530,550]],{stroke:BLUE,strokeWidth:4});
text('LATERAL FLATTEN',570,500,46,'start');
highlight(152,657,1196,136);
tb(150,585,[320,340,200,340],70,[['ORDER_ID','SKU','QTY','PRICE'],['3','SKU-105','1','46.83'],['3','SKU-368','3','73.24']],42);
rect(90,835,1320,285,{strokeWidth:2.6});
lines(['SELECT e.v:order_id::INTEGER AS ORDER_ID,','       f.value:sku::STRING   AS SKU, ...','FROM RAW.ORDER_EVENTS e,','     LATERAL FLATTEN(input => e.v:items) f;'],140,900,42,58);
text('40 placed events become 82 item rows',750,1170,42,'middle',GREY);
const gy=1900,s=0.52,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
cLabel('an',185,gy-200,{side:'left'});
cBubble('events with an empty list drop out. OUTER => TRUE keeps them.',750,1320,{to:[260,head],size:44,maxW:820});
signature();
