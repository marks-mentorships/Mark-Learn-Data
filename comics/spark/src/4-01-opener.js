// size: 1500x2000
// out: comics/spark/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 is about making the job faster by changing one thing at a time.
cChapter('chapter 4','make it fast','the job runs on the cluster. an changes one thing at a time, and looks.');
// panel with four dials
rect(470,1000,940,720,{strokeWidth:3.2});
[['partitions',700,1180],['cores',1180,1180],['memory',700,1500],['joins',1180,1500]].forEach(([n,x,y])=>{
  ell(x,y,210,210,{strokeWidth:3});
  [-2.4,-1.57,-0.74].forEach(a=>line(x+Math.cos(a)*115,y+Math.sin(a)*115,x+Math.cos(a)*135,y+Math.sin(a)*135,{strokeWidth:2.4}));
  line(x,y,x+55,y-60,{strokeWidth:4});ell(x,y,22,22,{fill:INK,fillStyle:'solid'});
  text(n,x,y+165,50);});
const gy=1800,s=0.75;
person(230,gy,{s,pose:'point',to:[585,1190],look:1});
text('an',230,gy+95,56);
signature();
