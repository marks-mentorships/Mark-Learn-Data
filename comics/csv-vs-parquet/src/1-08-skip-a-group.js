// size: 1500x2000
// out: comics/csv-vs-parquet/images/1-08-skip-a-group.png
// kit: tools/comic-kit.js
// Reader gets: a question about one month skips every row group whose smallest and largest date show that it cannot match. This is row group pruning, and it needs a file in date order.
cCaption('and the bookings made in january 2020? most shelves stay shut.',150,{size:64,maxW:1200});
// all 82 row groups, 17px each, group 1 on top
const x=70,y=330,w=330,r=17;
highlight(x+4,y+40*r,w-8,5*r);
rect(x,y,w,82*r+80,{strokeWidth:4.5});
for(let i=1;i<=82;i++)line(x,y+i*r,x+w,y+i*r,{strokeWidth:i===82?4:1.6,roughness:0.7,stroke:(i>=40&&i<=45)||i===82?INK:GREY});
text('footer',x+w/2,y+82*r+55,46);
text('82 row groups',x+w/2,y+82*r+140,50);
rect(500,330,940,220,{strokeWidth:3.2});
lines(['SELECT sum(amount_vnd) FROM bookings',"WHERE created_at >= '2020-01-01'","  AND created_at < '2020-02-01'"],535,392,44,60,'start');
// seven of them, close up
const X=560,Y=690,R=84;
line(x+w+20,y+40*r,X-6,Y+R,{strokeWidth:2.4,stroke:GREY});line(x+w+20,y+45*r,X-6,Y+6*R,{strokeWidth:2.4,stroke:GREY});
text('group',X+20,660,42,'start',GREY);text('smallest',X+320,660,42,'middle',GREY);text('largest',X+590,660,42,'middle',GREY);
[[40,'2019-12-17','2019-12-26'],[41,'2019-12-26','2020-01-04'],[42,'2020-01-04','2020-01-13'],[43,'2020-01-13','2020-01-22'],[44,'2020-01-22','2020-01-31'],[45,'2020-01-31','2020-02-09'],[46,'2020-02-09','2020-02-18']]
 .forEach(([g,a,b],i)=>{const on=i>0&&i<6,c=on?INK:GREY,yy=Y+i*R;
  rect(X,yy,880,R,{strokeWidth:on?3.4:2,stroke:c});text(String(g),X+60,yy+57,46,'middle',c);text(a,X+320,yy+57,46,'middle',c);text(b,X+590,yy+57,46,'middle',c);text(on?'open':'skip',X+800,yy+57,46,'middle',c);});
text('5 of 82 can hold january',1000,1355,64);
text('skipping the others: row group pruning',1000,1422,46);
const gy=1870,s=0.53,head=gy-790*s;
person(590,gy,{s,look:1,mood:'neutral'});
cBubble('only because the file is in date order. mix the dates, and no shelf can be skipped.',1110,1660,{to:[640,head+75],size:44,maxW:500});
cLabel('tuan',640,gy-60*s);
text('measured on one laptop, 10 million made-up bookings',60,1935,38,'start',GREY);
signature();
