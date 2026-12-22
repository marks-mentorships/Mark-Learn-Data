// size: 1500x2000
// out: comics/spark/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 is about sending the work to a cluster of machines.
cChapter('chapter 3','a real cluster','the code works on six rows. now an sends it to workers.');
[['master',520],['worker',820],['worker',1120]].forEach(([n,x])=>{
  rect(x,1150,250,330,{strokeWidth:3.2});[1200,1240,1280].forEach(y=>line(x+40,y,x+210,y,{strokeWidth:2.2,stroke:GREY}));
  ell(x+125,1350,34,34,{strokeWidth:2.4});text(n,x+125,1450,50);});
const gy=1890,s=0.72;
person(230,gy,{s,pose:'point',to:[460,1580],mood:'happy',look:1});
rect(380,1530,380,130,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text('views_by_city.py',570,1608,40);
cLabel('an',180,gy-200,{side:'left'});
signature();
