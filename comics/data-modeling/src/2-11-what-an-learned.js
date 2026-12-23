// size: 1500x2000
// out: comics/data-modeling/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 2 in one place.
text('chapter 2',W/2,140,44,'middle',GREY);
text('what an learned',W/2,250,90);
highlight(440,874,438,68);
['each dimension row gets a key of our own','no match? point at -1, unknown','one date table, one row per day, many roles',
 'count rows before and after every join','add up first, then join. divide last.'].forEach((s,i)=>{
  const y=420+i*170;ell(120,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.6});text(s,160,y,50,'start');});
const gy=1880,s=0.6,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('the total holds. until a home changes.',890,1430,{to:[375,head-6],size:48,maxW:440,think:true});
cLabel('an',280,1720,{side:'left'});
signature();
