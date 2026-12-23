// size: 1500x2000
// out: comics/capstone/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 3 in one place.
text('chapter 3',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['a test looks for bad rows, none is good','use dbt build, not dbt run','revenue is paid, on the day it was paid','stop at the first step that fails','write down every run, before it starts'];
let y=460;
items.forEach((t,i)=>{const ls=cWrap(t,1280,50);
  if(i===2)highlight(150,y-48,905,66);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  ls.forEach((l,j)=>text(l,160,y+j*62,50,'start'));y+=ls.length*62+80;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('it works. but only when i type the command.',870,1330,{to:[350,head],size:48,maxW:520,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
