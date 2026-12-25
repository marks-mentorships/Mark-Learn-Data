// size: 1500x2000
// out: comics/bronze-silver-gold/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: keep the raw rows, clean them once in the middle, and let people read the top. Raw is bronze. In dbt, staging is not.
text('what an learned',W/2,200,96);
[['keep the raw rows in bronze,','and never edit them.'],['clean once, in silver:','one row per real thing.'],['people read gold. and in dbt,','staging is not bronze.']].forEach((ls,i)=>{
  const y=390+i*215;ell(190,y+18,110,110,{strokeWidth:3.4});text(String(i+1),190,y+40,64);lines(ls,300,y,60,76);});
highlight(548,1048,352,74);
rect(500,1010,940,650,{strokeWidth:3.4});
text('in one breath:',560,1100,52,'start');
lines(['bronze keeps the data as it','came, silver cleans it into','one row per thing, and gold','shapes it for the people','who ask.'],560,1225,54,86);
const gy=1860,s=0.88;
person(240,gy,{s,look:1,mood:'happy'});
cLabel('an',310,gy-90,{size:46});
signature();
