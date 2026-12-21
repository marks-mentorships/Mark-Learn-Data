// size: 2000x1125
// out: decks/analytics-stack/images/32-snapshots.png
// Reader gets: copy the whole product table into a dated partition every day, then join each order to the partition with its own date.
text('snapshots: the modern way',1000,115,80);
const tbl=(x,y,cw,head,rows,rh=66)=>{const w=cw.reduce((a,b)=>a+b,0);rect(x,y,w,rh*(rows.length+1));line(x+8,y+rh,x+w-8,y+rh,{strokeWidth:2.4});
  let cx=x;cw.forEach((c,j)=>{if(j)line(cx,y+8,cx,y+rh*(rows.length+1)-8,{strokeWidth:1.6,stroke:GREY});
    text(head[j],cx+16,y+rh-20,38,'start',GREY);rows.forEach((r,i)=>text(r[j],cx+16,y+rh*(i+2)-20,40,'start'));cx+=c;});return w;};
text('copy the whole product table every day',60,205,42,'start',GREY);
highlight(40,462,950,225);          // the partition the 2020-01-04 order matches
const CP=[270,370,250], HP=['product_key','description','department'];
text('ds=2020-01-03',60,285,50,'start');
tbl(60,300,CP,HP,[['12345','IntelliKidz 1.0','Education']]);
text('ds=2020-01-04',60,515,50,'start');
tbl(60,530,CP,HP,[['12345','IntelliKidz 1.0','Strategy']]);
// orders (fact)
text('orders',1190,350,50,'start');
tbl(1190,375,[190,270,290],['order_id','order_date','product_key'],[['2001','2020-01-03','12345'],['2002','2020-01-04','12345']]);
arrow([[1185,474],[1090,440],[985,392]],{strokeWidth:2.8});
arrow([[1185,540],[1090,610],[985,610]],{strokeWidth:3.2,stroke:BLUE});
text('same date',1130,680,40,'middle',GREY);
// current + why
text('current values?',1190,780,46,'start');
text('join the latest partition',1190,835,40,'start',GREY);
text('why it works now',60,800,46,'start');
text('storage is cheap',60,855,40,'start',GREY);
text('the idea is simple',60,907,40,'start',GREY);
signature();
