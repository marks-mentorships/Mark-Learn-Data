// size: 1500x2000
// out: comics/dbt/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 4 in one place.
text('chapter 4',W/2,125,44,'middle',GREY);
cCaption('what an learned',220,{size:90});
const items=['warn for things to discuss,\nerror for things that must hold.','name a rule once, test it everywhere.','target/ shows exactly what dbt ran.','pull request, test build, review, merge.','--target prod: same models, real warehouse.'];
let y=440;
items.forEach((t,i)=>{if(i===3)highlight(115,y-48,900,76);ell(85,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.5});t.split('\n').forEach((l,k)=>text(l,125,y+k*62,50,'start'));y+=t.split('\n').length*62+68;});
const gy=1800,s=0.65,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('tonight it runs without me.',950,1250,{to:[370,head],size:50,maxW:480,think:true});
text('an',330,gy+90,56);
signature();
