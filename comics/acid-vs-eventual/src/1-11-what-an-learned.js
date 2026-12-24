// size: 1500x2000
// out: comics/acid-vs-eventual/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/acid-vs-eventual/kit.js
// Reader gets: ACID: a change happens completely or not at all, and it stays. eventual consistency: a copy agrees a moment later. use the copy where a late answer is fine.
text('what an learned',W/2,200,96);
[['ACID keeps the two writes together,','and a crash does not lose them.'],['a copy helps many readers,','but it can be a moment late.'],['the C in ACID is about rules.','eventual consistency is about copies.']].forEach((ls,i)=>{
  const y=390+i*215;ell(170,y+18,110,110,{strokeWidth:3.4});text(String(i+1),170,y+40,64);lines(ls,275,y,58,76);});
highlight(548,1048,352,74);
rect(500,1010,940,650,{strokeWidth:3.4});
text('in one breath:',560,1100,52,'start');
lines(['with ACID a change happens fully','or not at all. with eventual','consistency the copies agree a','moment later. use the first where','a wrong answer costs money, the','second where a late one is fine.'],550,1210,50,78);
const gy=1860,s=0.88;
person(240,gy,{s,look:1,mood:'happy'});
cLabel('an',310,gy-90,{size:46});
signature();
