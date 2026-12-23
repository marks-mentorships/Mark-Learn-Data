// size: 1500x2000
// out: comics/capstone/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 1 in one place.
text('chapter 1',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['raw means as it arrived, nothing fixed','check the header before you load','all three files, or none','read every page, then count the rows','one row per booking, and\nloading again is safe'];
let y=460;
items.forEach((t,i)=>{const ls=cWrap(t,1280,50);
  if(i===4)highlight(150,y+62-48,480,66);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  ls.forEach((l,j)=>text(l,160,y+j*62,50,'start'));y+=ls.length*62+60;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('105 bookings are in. but hanoi is in the city sheet three times.',870,1330,{to:[350,head],size:48,maxW:620,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
