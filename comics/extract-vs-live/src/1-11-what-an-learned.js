// size: 1500x2000
// out: comics/extract-vs-live/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: an extract is fast and as old as its last refresh. Live is fresh, and every click is a query somebody usually pays for. Ask how old the number may be.
text('what an learned',W/2,200,96);
[['an extract is a copy: fast, and','as old as its last refresh.'],['live is as new as the warehouse,','and every click gives it work.'],['ask first:','how old may this number be?']].forEach((ls,i)=>{
  const y=390+i*215;ell(190,y+18,110,110,{strokeWidth:3.4});text(String(i+1),190,y+40,64);lines(ls,300,y,60,76);});
highlight(548,1048,352,74);
rect(500,1010,940,650,{strokeWidth:3.4});
text('in one breath:',560,1100,52,'start');
lines(['an extract is a fast copy that','gets old, and a live query asks','the warehouse at every click, so','it is fresh, but usually slower','and rarely free.'],560,1225,52,86);
const gy=1860,s=0.88;
person(240,gy,{s,look:1,mood:'happy'});
cLabel('an',310,gy-90,{size:46});
signature();
