// size: 1500x2000
// out: comics/etl-vs-elt/images/1-02-load-then-dbt.png
// kit: tools/comic-kit.js
// Reader gets: in ELT the raw tables land in the warehouse as they came, and dbt cleans them there with SQL.
// tab(x,y,cols,rows): a table with a header line. cols = [[name, x offset, 'end'?]]
const tab=(x,y,w,cols,rows,o={})=>{const z=o.size||42,rh=o.rh||62;rect(x,y,w,rh*(rows.length+1)+14,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});
  line(x,y+rh+4,x+w,y+rh+4,{strokeWidth:2.4});
  cols.forEach(([n,dx,a])=>text(n,x+dx,y+rh*0.72,z*0.95,a||'start',GREY));
  rows.forEach((r,j)=>r.forEach((v,i)=>text(String(v),x+cols[i][1],y+4+rh*(j+1)+rh*0.72,z,cols[i][2]||'start',(o.grey||[]).includes(j)?GREY:INK)));return y+rh*(rows.length+1)+14;};

cCaption('an\u2019s plan is ELT. load everything first, then clean it inside.',140,{size:62,maxW:1200});
cyl(60,320,920,1560,{strokeWidth:3.6});
rect(1120,330,320,150);text('bookings.csv',1280,395,44);text('400 rows',1280,450,42,'middle',GREY);
arrow([[1112,415],[1000,415],[860,425]],{strokeWidth:3.4});
text('load',1020,385,44);
text('raw_bookings',150,615,48,'start');text('400 rows',890,615,42,'end',GREY);
tab(150,640,740,[['id',130,'end'],['state',190],['amount_vnd',700,'end']],[[365,'checked_in','2,800,000'],[366,'cancelled','900,000'],[367,'checked_out','2,800,000'],[368,'confirmed','4,200,000']]);
text('...',520,985,44,'middle',GREY);
arrow([[300,975],[294,1010],[300,1052]],{strokeWidth:3.2});
frame(150,1060,740,290,'editor');text('dbt',850,1110,46,'end');
highlight(180,1274,625,60);
lines(['SELECT id, state, amount_vnd','FROM raw_bookings',"WHERE state = 'checked_out'"],190,1185,43,65);
arrow([[300,1358],[294,1395],[300,1440]],{strokeWidth:3.2});
text('finished_stays',355,1425,48,'start');text('310 rows',890,1425,42,'end',GREY);
tab(150,1450,740,[['id',130,'end'],['state',190],['amount_vnd',700,'end']],[[367,'checked_out','2,800,000']]);
text('...',520,1610,44,'middle',GREY);
text('the warehouse',520,1740,46,'middle',GREY);
const gy=1800,s=0.72;
person(1240,gy,{s,look:-1,mood:'happy'});
cBubble('the raw table\nstays. i only\nread from it.',1225,930,{to:[1240,gy-800*s],size:44,maxW:400});
cLabel('an',1295,gy-200*s);
signature();
