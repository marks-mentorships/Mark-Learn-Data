// size: 1500x2000
// out: comics/app-db-vs-warehouse/images/1-05-add-one-column.png
// kit: tools/comic-kit.js
// Reader gets: to add up one column, a row store reads every page of the table, with all the other columns too.
cCaption('linh\u2019s question needs only the money.\nbut the money sits inside the rows.',150,{maxW:1340});
frame(60,300,1380,170,'editor','from linh');
text('SELECT sum(amount_vnd) FROM bookings',750,433,52);
// the same wall as on the page before, now all of it is read
const px=c=>530+c*76,py=r=>535+r*86;
highlight(px(0)-22,py(0)-20,12*76+22,5*86+22);
for(let r=0;r<5;r++)for(let c=0;c<12;c++){const x=px(c),y=py(r);rect(x,y,58,70,{strokeWidth:2.2,roughness:1});
  [18,34,50].forEach(d=>line(x+10,y+d,x+48,y+d,{strokeWidth:1.4,stroke:GREY,roughness:0.7}));}
person(250,955,{s:0.54,look:1,mood:'unsure',pose:'think'});
text('linh',250,1015,46);
// one page, blown up
line(px(5)-2,py(4)+74,90,1090,{strokeWidth:2.2,stroke:GREY});line(px(5)+60,py(4)+74,1410,1090,{strokeWidth:2.2,stroke:GREY});
rect(60,1090,1380,390,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});
const pale='#888';
[[43,12,8,'web','checked_out','3,000,000'],[44,5,2,'web','checked_out','1,500,000'],[45,9,8,'ios','cancelled','1,800,000'],[46,28,21,'web','checked_out','6,600,000']].forEach((r,i)=>{
  const y=1115+i*88;rect(90,y,1320,74,{strokeWidth:2.6,stroke:pale});
  [[178,'end'],[285,'end'],[385,'end'],[440,'start'],[605,'start']].forEach(([x,a],c)=>text(String(r[c]),x,y+52,46,a,pale));
  text(r[5],1190,y+54,54,'end');text('...',1330,y+48,46,'middle',pale);});
text('all 147,800 pages read',W/2,1640,96);
text('1.2 GB. linh asked for one column, not for all of them.',W/2,1725,50);
text('measured on one laptop, 10 million made-up bookings',60,1940,38,'start',GREY);
signature();
