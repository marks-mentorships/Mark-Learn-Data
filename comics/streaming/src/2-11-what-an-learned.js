// size: 1500x2000
// out: comics/streaming/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 2 in one place.
text('chapter 2',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['same key, same partition, in order','ask, look, work, ask again','bad message? put it aside with a reason','same group: share. other group:\neverything again','lag = the end of the log minus the bookmark'];
let y=470;
items.forEach((s,i)=>{if(i===0)highlight(150,y-48,600,66);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  const ls=s.split('\n');ls.forEach((l,j)=>text(l,160,y+j*62,50,'start'));y+=ls.length*62+85;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('i can read it all. now, put it in a table.',920,1400,{to:[370,head],size:48,maxW:520,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
