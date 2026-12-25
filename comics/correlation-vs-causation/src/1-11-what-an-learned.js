// size: 1500x2000
// out: comics/correlation-vs-causation/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// kit: comics/correlation-vs-causation/kit.js
// Reader gets: two numbers that move together do not say why. Look for the third thing, the other direction and luck, and test when a mistake is expensive.
text('what an learned',W/2,200,96);
[['two numbers can move together.','that does not say why.'],['look for the hand: a third thing,','the other direction, or luck.'],['if a mistake is expensive,','let chance choose a half, and test.']].forEach((ls,i)=>{
  const y=390+i*215;ell(170,y+18,110,110,{strokeWidth:3.4});text(String(i+1),170,y+40,64);lines(ls,270,y,56,76);});
highlight(548,1048,372,74);
rect(500,1010,940,650,{strokeWidth:3.4});
text('in one breath:',560,1100,52,'start');
lines(['a correlation says that two','numbers move together, not why.','a third thing may move both.','so i test a change on a random','half before i pay for all.'],560,1225,52,86);
const gy=1860,s=0.88;
person(240,gy,{s,look:1,mood:'happy'});
cLabel('an',310,gy-90,{size:46});
signature();
