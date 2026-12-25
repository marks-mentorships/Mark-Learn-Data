// size: 1500x2000
// out: comics/timestamps/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/timestamps/kit.js
// Reader gets: a timestamp is either a moment or a clock on a wall. Store the moment, remember the place, and decide whose day you count.
text('what an learned',W/2,200,96);
[['a moment is one point in time.','a clock only reads it.'],['read what the type keeps,','not what it is called.'],['a day needs a place. choose one','time zone for the report.']].forEach((ls,i)=>{
  const y=390+i*215;ell(190,y+18,110,110,{strokeWidth:3.4});text(String(i+1),190,y+40,64);lines(ls,300,y,60,76);});
highlight(548,1048,352,74);
rect(500,1010,940,680,{strokeWidth:3.4});
text('in one breath:',560,1100,52,'start');
lines(['a timestamp is a moment or a','clock on a wall, and its type','tells you which. store the','moment, remember the place,','and decide whose day you count.'],560,1225,52,86);
const gy=1860,s=0.88;
person(240,gy,{s,look:1,mood:'happy'});
cLabel('an',310,gy-90,{size:46});
signature();
