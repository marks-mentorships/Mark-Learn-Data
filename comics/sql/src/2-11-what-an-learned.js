// size: 1500x2000
// out: comics/sql/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 2 in one place.
text('chapter 2',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['GROUP BY: one pile, one row','WHERE stops rows, HAVING stops groups','JOIN follows a key to another table','LEFT JOIN keeps rows with no match','to show a zero, count the id, not the row'];
items.forEach((s,i)=>{const y=470+i*150;if(i===4)highlight(538,y-48,296,66);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(s,160,y,50,'start');});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('most bookings. but does it earn the most?',850,1370,{to:[350,head],size:48,maxW:460,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
