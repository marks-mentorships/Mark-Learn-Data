// size: 1500x2000
// out: comics/analytics-stack/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 is about data modeling, and its picture is one table of numbers with descriptions around it.
cChapter('chapter 3','data modeling for analytics','one analyst, too many questions,\nand a fix called models.');
// doodle: a table of numbers in the middle, four describing tables around it
rect(600,1170,300,280,{strokeWidth:3.2});text('facts',750,1232,50);line(600,1260,900,1260,{strokeWidth:2.4});
[1310,1360,1410].forEach(y=>line(630,y,870,y,{stroke:GREY,strokeWidth:2}));
[['who',230,920],['what',1030,920],['where',230,1560],['when',1030,1560]].forEach(([t,x,y])=>{
  rect(x,y,240,140,{strokeWidth:3});text(t,x+120,y+88,50);});
line(470,1060,600,1170);line(1030,1060,900,1170);line(470,1560,600,1450);line(1030,1560,900,1450);
signature();
