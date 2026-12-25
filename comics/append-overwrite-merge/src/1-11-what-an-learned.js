// size: 1500x2000
// out: comics/append-overwrite-merge/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/append-overwrite-merge/kit.js
// Reader gets: plan for the second run: make the write idempotent by overwriting a whole day or merging on a key, and append what never changes.
text('what an learned',W/2,200,96);
[['sooner or later, a job runs twice.','make the second run harmless.'],['overwrite fills a day again.','merge finds a row by its id.'],['append rows that never change.','drop their doubles by id later.']].forEach((ls,i)=>{
  const y=390+i*215;ell(190,y+18,110,110,{strokeWidth:3.4});text(String(i+1),190,y+40,64);lines(ls,300,y,60,76);});
highlight(528,1048,352,74);
rect(480,1010,960,710,{strokeWidth:3.4});
text('in one breath:',540,1100,52,'start');
lines(['a job can run twice, so i make','the write idempotent: i overwrite','a whole day or merge on a key,','and i append rows that never','change, and drop their doubles','by id when i read.'],540,1220,52,86);
person(240,1860,{s:0.88,look:1,mood:'happy'});
cLabel('an',310,1770,{size:46});
signature();
