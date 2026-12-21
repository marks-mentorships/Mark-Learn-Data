// size: 1500x2000
// out: comics/analytics-stack/images/3-08-date-dimension.png
// kit: tools/comic-kit.js
// Reader gets: a date dimension has one row per day with weekend and holiday flags worked out, so "weekends vs weekdays" is one join and a group by.
// tbl3(x,y,cols,rows,{size,rh}): sketched table, cols = [[name,width],...]; returns the bottom y
const tbl3=(x,y,cols,rows,o={})=>{const sz=o.size||40,rh=o.rh||Math.round(sz*1.6),w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach((c,i)=>{if(i)line(cx,y,cx,y+h,{strokeWidth:1.6,stroke:GREY,roughness:0.8});
    text(c[0],cx+14,y+rh*0.7,sz,"start",GREY);rows.forEach((r,j)=>text(String(r[i]),cx+14,y+rh*(j+1)+rh*0.7,sz,"start"));cx+=c[1];});
  return y+h;};
cCaption('the date dimension: one row per day,\nwith the calendar already worked out.',150,{size:62});
text('dim_date',60,340,46,'start');
highlight(702,362,528,254);
tbl3(60,365,[['date_key',200],['date',220],['day_name',220],['is_weekend',230],['is_holiday',300],['quarter',175]],
  [[20200101,'2020-01-01','wednesday','no','yes (new year)','2020-Q1'],[20200103,'2020-01-03','friday','no','no','2020-Q1'],
   [20200104,'2020-01-04','saturday','yes','no','2020-Q1']],{size:38,rh:62});
text('fact_orders',60,745,46,'start');
tbl3(60,765,[['order_id',180],['date_key',220],['amount',160]],[[1001,20200104,30]],{size:38,rh:62});
arrow([[425,762],[350,690],[200,622]],{stroke:BLUE,strokeWidth:3.4});
text('join on date_key',430,690,40,'start',GREY);
text('weekend vs weekday sales?',740,745,44,'start');
lines(['select is_weekend, sum(amount)','from fact_orders','join dim_date using (date_key)','group by 1'],740,795,40,50);
text('one join, no date maths',740,1000,40,'start',GREY);
text('a raw timestamp 2020-01-04 09:15',60,945,38,'start',GREY);text('can\u2019t say \u201choliday\u201d',60,995,38,'start',GREY);
const gy=1860,s=0.66,head=gy-790*s;
person(300,gy,{s,pose:'think',mood:'unsure',look:1});
person(1180,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('do we sell more on weekends?',650,1150,{to:[305,head-6],size:46,maxW:400});
cBubble('one join and a group by. done.',820,1520,{to:[1175,head-6],size:46,maxW:400});
cLabel('linh',245,1680,{side:'left'});cLabel('an',1235,1680);
signature();
