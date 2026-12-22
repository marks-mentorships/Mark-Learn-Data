// size: 1500x2000
// out: comics/snowflake/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the chapter's ideas in five lines: JSON fits in a column, QUALIFY keeps the latest, mistakes can be undone, clones are cheap, only changes need work.
text('chapter 2',W/2,105,44,'middle',GREY);
text('what an learned',750,200,90);
rect(110,300,1280,720,{strokeWidth:3});
highlight(195,646,800,58);
['JSON fits in one VARIANT column','QUALIFY keeps the newest row of each order','time travel undoes a wrong delete','a clone shares files until something changes','process what changed, not the whole table'].forEach((l,i)=>{
  ell(170+8,423+i*125-0,14,14,{fill:INK,fillStyle:'solid'});text(l,215,438+i*125,48,'start');});
const gy=1830,s=0.8;
person(680,gy,{s,pose:'point',to:[900,1420],mood:'happy',look:1});
rect(850,1300,190,230,{fill:'#fff',fillStyle:'solid',strokeWidth:3}); text('{ }',945,1440,80);
cLabel('an',620,gy-220,{side:'left'});
signature();
