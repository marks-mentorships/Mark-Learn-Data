// size: 1500x2000
// out: comics/dbt/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 1 in one place.
text('chapter 1',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['dbt does the T: sql inside the warehouse.','a model is one select in one file.','profiles.yml says where. dbt debug checks it.','raw data arrives first. dbt does not load it.','source() and ref() give dbt the order.'];
let y=460;
items.forEach((s,i)=>{const ls=cWrap(s,1250,50);
  if(i===4)highlight(150,y-48,912,66);
  ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});
  ls.forEach((l,j)=>text(l,160,y+j*62,50,'start'));y+=ls.length*62+80;});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('next: all three raw tables, and a real revenue table.',900,1370,{to:[360,head],size:48,maxW:500,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
