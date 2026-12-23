// size: 1500x2000
// out: comics/streaming/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 1 in one place.
text('chapter 1',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['an event is a fact with a time','a topic is a log. reading removes nothing','an address is topic, partition, offset','retention is your time to fix a bug','flush, and read the delivery report'];
let y=460;
items.forEach((s,i)=>{
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  if(i==1){highlight(525,y-48,600,66);text('a topic is a log.',160,y,50,'start');text('reading removes nothing',535,y,50,'start');}
  else text(s,160,y,50,'start');
  y+=130;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('the events are in there. now i want them in order.',850,1340,{to:[350,head],size:48,maxW:500,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
