// size: 1500x2000
// out: comics/analytics-stack/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the chapter's ideas in five lines: models defined once, lineage, kimball's four choices, grain, snapshots and modeling just in time.
text('chapter 3',W/2,105,44,'middle',GREY);
text('what an learned',750,200,90);
highlight(160,846,158,62);
[['a model is a query plus meaning,','defined once in a shared layer'],['models build on models:','that chain is lineage'],
 ['kimball: process, grain,','dimensions, facts. a star.'],['grain says what one row means.','pick the most detailed one'],
 ['snapshot dimensions that change.','and model just in time: only what people ask for']].forEach(([a,b],i)=>{
  const y=380+i*170;ell(130,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.6});
  text(a,170,y,54,'start');text(b,170,y+60,44,'start',GREY);});
const gy=1880,s=0.6,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('now everyone can use the data. what could go wrong?',820,1500,{to:[335,head-6],size:44,maxW:440,think:true});
cLabel('an',280,1720,{side:'left'});
signature();
