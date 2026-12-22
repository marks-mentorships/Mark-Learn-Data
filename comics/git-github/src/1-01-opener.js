// size: 1500x2000
// out: comics/git-github/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is about saving your work as snapshots you can go back to.
cChapter('chapter 1','save points','an, one folder, and too many copies of one file');
const y=1100;
line(450,y,540,y);line(910,y,1000,y);
[90,550,1010].forEach((x,i)=>{
  rect(x,y-190,360,360,{strokeWidth:3.4});rect(x+25,y-160,310,270,{strokeWidth:2});
  curve([[x+60,y-70],[x+65,y-105],[x+140,y-105],[x+155,y-80],[x+300,y-80]],{strokeWidth:2.6});
  rect(x+60,y-80,240,160,{strokeWidth:2.6});
  for(let k=0;k<=i;k++){const px=x+80+k*55,py=y-55+k*12;rect(px,py,90,110,{fill:'#fff',fillStyle:'solid',strokeWidth:2.4});
    [28,52,76].forEach(d=>line(px+15,py+d,px+72,py+d,{strokeWidth:1.6}));}
});
ell(1190,y-10,440,460,{stroke:BLUE,strokeWidth:3.6});
person(750,1860,{s:0.6,pose:'think',mood:'unsure'});
cLabel('an',800,1660);
signature();
