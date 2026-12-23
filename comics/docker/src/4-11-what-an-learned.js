// size: 1500x2000
// out: comics/docker/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 4 in one place.
text('chapter 4',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['started is not ready: add a healthcheck','new code needs up -d --build','state, logs, settings, inside. then change one thing','137 and no error: ask about memory','down keeps the data, down -v does not'];
let y=440;
highlight(668,950,418,54);
items.forEach((s,i)=>{const ls=cWrap(s,1200,50);ls.forEach((l,j)=>text(l,160,y+j*62,50,'start'));
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});y+=ls.length*62+60;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('who is next? bao just got a new laptop.',910,1370,{to:[350,head],size:48,maxW:480,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
