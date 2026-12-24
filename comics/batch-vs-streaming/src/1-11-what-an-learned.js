// size: 1500x2000
// out: comics/batch-vs-streaming/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/batch-vs-streaming/kit.js
// Reader gets: batch works through a pile on a schedule. A stream handles each event as it comes. If nobody acts within minutes, take batch.
text('what an learned',W/2,200,96);
[['a batch waits, then takes the whole pile.','smaller batches, shorter waits.'],['a stream takes seconds, never sleeps,','and gives a number so far.'],['first ask who acts on the number,','and how fast.']].forEach((ls,i)=>{
  const y=390+i*215;ell(170,y+18,110,110,{strokeWidth:3.4});text(String(i+1),170,y+40,64);lines(ls,270,y,56,76);});
highlight(548,1048,372,74);
rect(500,1010,940,650,{strokeWidth:3.4});
text('in one breath:',560,1100,52,'start');
lines(['batch works through a pile on','a schedule, a stream handles','each event as it comes, and if','nobody acts within minutes,','i take batch.'],560,1225,52,86);
const gy=1860,s=0.88;
person(240,gy,{s,look:1,mood:'happy'});
cLabel('an',310,gy-90,{size:46});
signature();
