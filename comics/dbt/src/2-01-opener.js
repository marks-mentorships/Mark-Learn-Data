// size: 1500x2000
// out: comics/dbt/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 builds models in layers and adds tests, so that bad data stops before it reaches people.
const y0=cChapter('chapter 2','layers and tests','an builds clean tables step by step,\nand teaches dbt to check them.');
[['marts',920],['intermediate',1170],['staging',1420]].forEach(([n,y])=>{
  rect(330,y,640,40,{strokeWidth:3}); line(370,y+40,370,y+90,{strokeWidth:2.6}); line(930,y+40,930,y+90,{strokeWidth:2.6});
  rect(420,y-90,120,90,{strokeWidth:2.4}); rect(560,y-70,100,70,{strokeWidth:2.4});
  text(n,835,y-30,52);
  curve([[1040,y-30],[1065,y-5],[1080,y-10]],{strokeWidth:4}); curve([[1080,y-10],[1110,y-55],[1145,y-80]],{strokeWidth:4});});
arrow([[220,1470],[205,1150],[220,840]],{stroke:BLUE,strokeWidth:4});
const gy=1880,s=0.45;
person(1200,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('an',1240,gy-170);
signature();
