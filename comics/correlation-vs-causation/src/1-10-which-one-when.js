// size: 1500x2000
// out: comics/correlation-vs-causation/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/correlation-vs-causation/kit.js
// Reader gets: a cheap step that you can undo: a correlation is enough to try it. An expensive one: test first. No test possible: compare, and say "we think".
cCaption('what does it cost\nif we are wrong?',150,{size:64,maxW:1300});
highlight(515,740,325,80);
[['try it',['a mistake is cheap, and you can','undo it. a correlation is enough to try.']],['test first',['a mistake is expensive, and you','can choose who gets the change.']],['compare',['the change is there already, or you','cannot choose. say "we think".']]].forEach(([n,ls],i)=>{const y=320+i*380;
  rect(60,y,1380,345,{strokeWidth:3.2});text(n,540,y+95,62,'start');text('take this when',540,y+155,42,'start',GREY);lines(ls,540,y+225,48,66);});
// try it: two boxes on strings, nobody knows the hand
text('?',290,420,80);ccString([[265,425],[215,480],[190,525]]);ccString([[315,425],[365,480],[390,525]]);ccTag('',190,525,120,80);ccTag('',390,525,120,80);
curve([[150,585],[185,570],[230,545]],{strokeWidth:4});curve([[350,585],[385,570],[430,545]],{strokeWidth:4});
// test first: the hat and two halves
ell(290,790,170,36,{strokeWidth:3});curve([[236,794],[246,835],[290,850],[334,835],[344,794]],{strokeWidth:3});rect(268,742,44,40,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid'});
arrow([[232,840],[200,860],[180,900]],{strokeWidth:3});arrow([[348,840],[380,860],[400,900]],{strokeWidth:3});
ccHouse(170,1010,90);text('A',170,1000,46);ccHouse(410,1010,90);text('B',410,1000,46);
// compare: the numbers of the page before
[[1220,'8','14','1 home, new price'],[1350,'47','88','15 homes, no change']].forEach(([y,a,b,t])=>{text(t,275,y-65,38,'middle',GREY);text(a,150,y,50,'end');arrow([[168,y-16],[195,y-18],[228,y-16]],{strokeWidth:3.4});text(b+' bookings',242,y,42,'start');});
const gy=1900,s=0.52,head=gy-790*s;
person(230,gy,{s,look:1,mood:'happy'});cLabel('linh',272,gy-80);
cBubble('photos for 24 homes cost\na lot. so 12 homes first.',830,1640,{to:[272,head+30],size:50,maxW:760});
signature();
