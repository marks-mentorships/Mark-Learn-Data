// size: 1500x2000
// out: comics/spark/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 1 in one place.
text('chapter 1',W/2,150,44,'middle',GREY);
text('what an learned',W/2,260,90);
rect(100,340,1300,900);
highlight(205,949,695,66);
['1  too big for memory? work on it in pieces','2  the driver plans, the executors work','3  a SparkSession starts everything','4  nothing runs until an action','5  one partition = one task = one core'].forEach((t,i)=>{
  const y=500+i*165;text(t,220,y,48,'start');
  curve([[145,y-20],[165,y],[195,y-45]],{strokeWidth:4});});
const gy=1900,s=0.62,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('next: what if the pieces need each other?',930,1430,{to:[370,head],size:48,maxW:500});
cLabel('an',285,gy-230,{side:'left'});
signature();
