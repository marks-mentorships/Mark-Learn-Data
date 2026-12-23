// size: 1500x2000
// out: comics/sql/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 1 in one place.
text('chapter 1',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['SELECT picks columns, WHERE keeps rows','no ORDER BY, no order. add an id to break ties','AND goes before OR: use brackets','NULL is unknown. WHERE drops it silently','a query that runs can still be wrong'];
highlight(595,988,440,66);
items.forEach((s,i)=>{const y=440+i*148;ell(138,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});text(s,180,y,50,'start');});
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('i can list rows. linh wants totals.',880,1340,{to:[350,head],size:48,maxW:460,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
