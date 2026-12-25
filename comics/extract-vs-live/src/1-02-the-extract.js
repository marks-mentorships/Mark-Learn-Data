// size: 1500x2000
// out: comics/extract-vs-live/images/1-02-the-extract.png
// kit: tools/comic-kit.js
// Reader gets: an extract is a copy of the table inside the BI tool. It was made at 6:00, and every chart reads that copy.
// clock face at x,y with radius r that shows h:m
const clockAt=(x,y,r,h,m=0)=>{ell(x,y,2*r,2*r,{strokeWidth:3.6,fill:'#fff',fillStyle:'solid'});
  const hand=(t,l,w)=>line(x,y,x+Math.sin(t)*l,y-Math.cos(t)*l,{strokeWidth:w,roughness:0.7});
  hand((h%12+m/60)/12*2*Math.PI,r*0.5,5);hand(m/60*2*Math.PI,r*0.78,3.6);};
const all=[['...','',''],['240','04-07 18:20','Da Lat'],['241','04-07 18:36','Ho Chi Minh City'],['242','04-09 07:11','Da Lat'],['243','04-09 07:30','Hanoi']];
// the bookings table, 820 wide: header, line, rows
const table=(x,y,rows)=>{rect(x,y,820,82+58*rows.length,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});line(x,y+68,x+820,y+68,{strokeWidth:2.4});
  text('id',x+110,y+44,40,'end',GREY);text('created_at',x+150,y+44,40,'start',GREY);text('city_name',x+450,y+44,40,'start',GREY);
  rows.forEach((r,i)=>{const b=y+116+i*58;text(r[0],x+110,b,42,'end');text(r[1],x+150,b,42,'start');text(r[2],x+450,b,42,'start');});};
cCaption('linh\u2019s charts never ask the warehouse. they read a copy from 6:00.',130,{size:62,maxW:1250});
// the BI tool holds the chart and the copy
frame(60,300,920,762,'editor','the BI tool');
text('241',400,490,120,'end');text('bookings so far',430,480,46,'start');
arrow([[330,515],[327,570],[330,625]],{strokeWidth:4.5});
highlight(100,640,222,66);text('extract',112,692,56,'start');text('a copy, 241 rows',350,692,46,'start');
table(110,725,all.slice(0,3));
text('Tableau: extract. Power BI: Import.',112,1026,40,'start',GREY);
text('the program that',1015,350,42,'start',GREY);text('draws the charts',1015,405,42,'start',GREY);
// the copy was made at 6:00
arrow([[330,1290],[326,1180],[330,1078]],{strokeWidth:5});
clockAt(470,1156,62,6);text('6:00',555,1176,60,'start');
cyl(60,1255,920,625,{strokeWidth:3.6});
text('the warehouse at 9:00, 243 rows',520,1360,48);
table(110,1392,all);text('a database for questions',520,1830,42);
// linh
const gy=1650,s=0.72,head=gy-790*s;
person(1250,gy,{s,mood:'unsure',look:-1});
cBubble('so my copy never saw 242 and 243.',1238,760,{to:[1250,head-8],size:44,maxW:290});
text('linh',1250,gy+75,46);
signature();
