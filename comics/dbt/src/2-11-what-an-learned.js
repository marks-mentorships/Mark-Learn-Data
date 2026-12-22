// size: 1500x2000
// out: comics/dbt/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 2 in one place.
text('chapter 2',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['staging: one clean model per raw table.','know what one row means before you join.','dbt build runs and tests in order.','a test looks for bad rows. zero is a pass.','a failed test stops everything after it.'];
let y=440;
items.forEach((s,i)=>{if(i===4)highlight(150,y-48,940,66);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  text(s,160,y,50,'start');y+=135;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'think',mood:'happy',look:1});
person(1150,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('linh',330-70*s,gy-380*s,{side:'left'}); cLabel('an',1150+70*s,gy-380*s);
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('i trust the number now. can it be faster?',620,1250,{to:[350,head],size:48,maxW:480});
signature();
