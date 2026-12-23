// size: 1500x2000
// out: comics/streaming/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 3 in one place.
text('chapter 3',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['raw table: what arrived. \nviews: what people use','rows first, bookmark last','a primary key makes repeats harmless','last to arrive is not always newest','a kafka transaction stops at the edge of kafka'];
let y=440;
items.forEach((s,i)=>{const ls=cWrap(s,1200,50);
  if(i===1)highlight(150,y-48,630,66);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  ls.forEach((l,j)=>text(l,160,y+j*62,50,'start'));y+=ls.length*62+80;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('one event came sixteen minutes late. which hour is it in?',880,1420,{to:[350,head],size:48,maxW:620,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
