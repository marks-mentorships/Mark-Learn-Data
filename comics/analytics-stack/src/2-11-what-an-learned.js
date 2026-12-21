// size: 1500x2000
// out: comics/analytics-stack/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the chapter's ideas in five lines: incremental load, OLTP vs OLAP and column storage, ELT, transforms as saved SELECTs, and the DAG.
text('chapter 2',W/2,140,44,'middle',GREY);
text('what an learned',W/2,250,90);
highlight(158,692,125,70);                   // ELT
[['copy only the new rows:','an incremental load, 10k a day, not 100M'],['the app asks OLTP, analysis asks OLAP.','warehouses store columns, not rows'],
 ['ELT: load raw first,','then transform inside the warehouse'],['a transform is a saved SELECT:','a table, a view or a materialized view'],
 ['a DAG runs the transforms','in order, every night']].forEach(([a,b],i)=>{
  const y=400+i*170;ell(130,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.6});
  text(a,170,y,54,'start');text(b,170,y+60,44,'start',GREY);});
const gy=1880,s=0.6,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('one warehouse, clean data. soon everyone will want numbers.',840,1500,{to:[335,head-6],size:44,maxW:440,think:true});
cLabel('an',280,1720,{side:'left'});
signature();
