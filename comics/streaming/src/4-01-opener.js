// size: 1500x2000
// out: comics/streaming/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 is about time: which window an event belongs to, how long to wait, and when not to stream at all.
cChapter('chapter 4','when did it happen?','the rows are right. now the clock is the problem');
const clock=(cx,cy,hourDeg,minDeg,name)=>{ell(cx,cy,440,440,{strokeWidth:4,roughness:1});
  const P=(a,r)=>[cx+r*Math.sin(a*Math.PI/180),cy-r*Math.cos(a*Math.PI/180)];
  for(let i=0;i<12;i++)line(...P(i*30,188),...P(i*30,208),{strokeWidth:3,roughness:0.6});
  [['12',0],['3',90],['6',180],['9',270]].forEach(([n,a])=>{const [x,y]=P(a,155);text(n,x,y+16,44);});
  line(cx,cy,...P(hourDeg,100),{strokeWidth:8,roughness:0.6});line(cx,cy,...P(minDeg,170),{strokeWidth:4,roughness:0.6});
  ell(cx,cy,20,20,{fill:INK,fillStyle:'solid'});text(name,cx,cy+310,56);};
clock(310,1180,275,60,'it happened');
clock(1190,1180,283.5,162,'it arrived');
for(let x=545;x<945;x+=46)line(x,1180,x+24,1180,{stroke:BLUE,strokeWidth:5,roughness:0.6});
rect(700,990,100,160,{fill:'#fff',fillStyle:'solid'});line(730,1010,770,1010,{strokeWidth:3});ell(750,1125,18,18,{strokeWidth:2});
signature();
