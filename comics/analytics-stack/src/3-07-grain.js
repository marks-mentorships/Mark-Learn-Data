// size: 1500x2000
// out: comics/analytics-stack/images/3-07-grain.png
// kit: tools/comic-kit.js
// Reader gets: grain is what one row means; at order grain you cannot tell which product sold, at line-item grain you can, and the rows still add up to the same 30.
// tbl3(x,y,cols,rows,{size,rh}): sketched table, cols = [[name,width],...]; returns the bottom y
const tbl3=(x,y,cols,rows,o={})=>{const sz=o.size||40,rh=o.rh||Math.round(sz*1.6),w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach((c,i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.6,stroke:GREY,roughness:0.8});
    text(c[0],cx+14,y+rh*0.7,sz,"start",GREY);rows.forEach((r,j)=>text(String(r[i]),cx+14,y+rh*(j+1)+rh*0.7,sz,"start"));cx+=c[1];});
  return y+h;};
cCaption('grain: what does one row mean?',170,{size:70});
text('order grain',100,310,48,'start');
tbl3(100,330,[['order_id',210],['order_date',270],['total',160]],[[1001,'2020-01-04',30]],{size:40,rh:62});
arrow([[960,388],[880,380],[770,388]],{strokeWidth:2.6});
text('which product sold?',980,385,44,'start');text('can\u2019t tell',980,440,40,'start',GREY);
text('line-item grain',100,540,48,'start');
highlight(70,556,930,284);
tbl3(100,570,[['order_id',210],['product',290],['quantity',190],['amount',170]],
  [[1001,'toothpaste',1,5],[1001,'apples',2,10],[1001,'milk',3,15]],{size:40,rh:62});
line(790,850,960,850,{strokeWidth:2.4});text('5 + 10 + 15 = 30',960,900,40,'end');
text('rule: pick the',1040,640,46,'start');text('most detailed',1040,700,46,'start');text('grain.',1040,760,46,'start');
text('you can always',1040,830,40,'start',GREY);text('add rows up later.',1040,880,40,'start',GREY);
const gy=1860,s=0.66,head=gy-790*s;
person(300,gy,{s,pose:'think',mood:'unsure',look:1});
person(1180,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('best-selling product per day?',650,1110,{to:[305,head-6],size:46,maxW:400});
arrow([[560,995],[480,930],[430,850]],{stroke:BLUE,strokeWidth:3.4});
cBubble('only the line items\ncan answer that.',820,1520,{to:[1175,head-6],size:44,maxW:480});
cLabel('linh',245,1680,{side:'left'});cLabel('an',1235,1680);
signature();
