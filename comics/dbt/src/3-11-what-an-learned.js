// size: 1500x2000
// out: comics/dbt/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 3 in one place.
text('chapter 3',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['view saves the query,\ntable saves the rows.','incremental adds only what is new.','merge updates a row.\na snapshot keeps the old one.',
  'macros and packages:\nwrite it once, use it often.','state:modified+ builds only what changed.'];
let y=440;
items.forEach((s,i)=>{const ls=s.split('\n');
  if(i===1)highlight(150,y-48,840,66);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  ls.forEach((l,j)=>text(l,160,y+j*62,50,'start'));y+=ls.length*62+60;});
const gy=1860,s=0.55;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
const t=0.5;
person(1100,gy,{s:t,pose:'rest',mood:'happy',look:-1});
cLabel('tuan',1100+70*t,gy-380*t);
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('nice. but what happens when your laptop is closed?',800,1310,{to:[1090,gy-790*t],size:44,maxW:600});
signature();
