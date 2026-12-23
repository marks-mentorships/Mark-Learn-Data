// size: 1500x2000
// out: comics/streaming/images/4-07-recompute-the-window.png
// kit: tools/comic-kit.js
// Reader gets: when a late event comes, compute the whole window again from the stored events instead of adding to the old total.
cCaption('almost 15 minutes late, a payment comes in. an old window has to change.',140,{size:62});
rect(90,320,700,290,{strokeWidth:3.4});
['evt-0061  booking_paid  1181','1,200,000 VND','happened 09:25:56,','arrived 09:40:51 (utc)'].forEach((s,i)=>text(s,440,388+i*62,i<2?44:40));
text('window_revenue',300,725,44,'start');
highlight(998,880,296,66);
rect(300,750,1050,320,{strokeWidth:3});line(300,840,1350,840,{strokeWidth:2.6});line(300,965,1350,965,{strokeWidth:1.8});
line(670,750,670,1070,{strokeWidth:1.8,stroke:GREY});
text('window_start',485,810,40,'middle',GREY);text('revenue',820,810,40,'middle',GREY);
text('09:00',485,928,52);text('28,800,000',840,928,48,'middle',GREY);line(715,912,965,908,{strokeWidth:4});text('30,000,000',1145,928,52);
text('09:30',485,1025,52);text('10,700,000',840,1025,48);text('still filling up',1145,1025,38,'middle',GREY);
arrow([[800,480],[1000,540],[1060,660],[1000,740],[960,862]],{stroke:BLUE,strokeWidth:4});
[[80,'add to the total:','a repeat is counted again'],[770,'compute the window again','and replace the row: always right']].forEach(([x,a,b])=>{
  rect(x,1110,650,200,{strokeWidth:3});text(a,x+325,1228,38);text(b,x+325,1280,38);});
line(380,1130,430,1180,{strokeWidth:6});line(430,1130,380,1180,{strokeWidth:6});
line(1065,1158,1090,1182,{strokeWidth:6});line(1090,1182,1140,1128,{strokeWidth:6});
text('INSERT OR REPLACE INTO window_revenue SELECT ...',W/2,1385,40);
const gy=1900,s=0.5,head=gy-790*s;
person(1170,gy,{s,mood:'happy',look:-1});cLabel('an',1205,1720);
cBubble('same event twice, same total. it can only correct itself.',540,1620,{to:[1115,head+25],size:46,maxW:520});
signature();
