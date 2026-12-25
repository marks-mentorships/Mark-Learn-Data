// size: 1500x2000
// out: comics/etl-vs-elt/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: ask where the T runs. ETL transforms before the load, ELT after it. Keep the raw rows, and add a small T first only when you must.
text('what an learned',W/2,200,96);
[['both ways do E, L and T.','ask where the T runs.'],['raw rows in the warehouse','let you change a rule later.'],['private, huge or strange data','often needs a small T first.']].forEach((ls,i)=>{
  const y=390+i*215;ell(190,y+18,110,110,{strokeWidth:3.4});text(String(i+1),190,y+40,64);lines(ls,300,y,60,76);});
highlight(548,1048,352,74);
rect(500,1010,940,650,{strokeWidth:3.4});
text('in one breath:',560,1100,52,'start');
lines(['ETL transforms the data before','the load, and ELT loads it raw','and transforms it inside the','warehouse, so you can change','the rules later.'],560,1225,52,86);
const gy=1860,s=0.88;
person(240,gy,{s,look:1,mood:'happy'});
cLabel('an',310,gy-90,{size:46});
signature();
