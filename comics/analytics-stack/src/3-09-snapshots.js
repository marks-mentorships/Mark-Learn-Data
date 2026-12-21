// size: 1500x2000
// out: comics/analytics-stack/images/3-09-snapshots.png
// kit: tools/comic-kit.js
// Reader gets: when a dimension changes, the old fixes are overwrite, add a row or add a column; the modern way is a daily snapshot, and each order joins the copy from its own date.
// tbl3(x,y,cols,rows,{size,rh}): sketched table, cols = [[name,width],...]; returns the bottom y
const tbl3=(x,y,cols,rows,o={})=>{const sz=o.size||40,rh=o.rh||Math.round(sz*1.6),w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach((c,i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.6,stroke:GREY,roughness:0.8});
    text(c[0],cx+14,y+rh*0.7,sz,"start",GREY);rows.forEach((r,j)=>text(String(r[i]),cx+14,y+rh*(j+1)+rh*0.7,sz,"start"));cx+=c[1];});
  return y+h;};
cCaption('dimensions change too.\nhow do old reports remember?',150,{size:64});
text('kimball\u2019s shop: product 12345 IntelliKidz 1.0 moves',750,330,40,'middle',GREY);
text('from Education to Strategy',750,380,40,'middle',GREY);
[['type 1: overwrite','old Education reports silently change'],['type 2: add a row','new key 25984, old reports stay the same'],
 ['type 3: add a column','prior_department keeps one old value']].forEach(([a,b],i)=>{
  text(a,60,460+i*62,42,'start');text(b,500,460+i*62,40,'start',GREY);});
text('the modern way: copy the whole table every day',60,690,46,'start');
text('ds=2020-01-03',60,760,42,'start');
tbl3(60,780,[['product_key',250],['department',240]],[[12345,'Education']],{size:38,rh:60});
highlight(40,920,540,200);
text('ds=2020-01-04',60,960,42,'start');
tbl3(60,980,[['product_key',250],['department',240]],[[12345,'Strategy']],{size:38,rh:60});
text('orders',700,760,42,'start');
tbl3(700,780,[['order_id',170],['order_date',240],['product_key',250]],[[2001,'2020-01-03',12345],[2002,'2020-01-04',12345]],{size:38,rh:60});
arrow([[692,870],[630,866],[562,870]],{strokeWidth:2.8});
arrow([[692,932],[640,1000],[562,1068]],{stroke:BLUE,strokeWidth:3.4});
text('each order joins the copy',720,1010,38,'start',GREY);text('from its own date',720,1055,38,'start',GREY);
text('current values? join the latest copy.',720,1130,38,'start',GREY);
const gy=1870,s=0.6,head=gy-790*s;
person(240,gy,{s,pose:'think',mood:'unsure',look:1});
person(1260,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('a whole copy every day?',560,1290,{to:[245,head-6],size:46,maxW:380});
cBubble('storage is cheap. it works for our listings too.',900,1680,{to:[1255,head-6],size:44,maxW:420});
cLabel('tuan',190,1700,{side:'left'});cLabel('an',1310,1700);
signature();
