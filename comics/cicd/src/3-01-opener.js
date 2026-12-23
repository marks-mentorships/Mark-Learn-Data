// size: 1500x2000
// out: comics/cicd/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 splits the work into several jobs, and adds the check that builds the tables.
cChapter('chapter 3','check the data too','more jobs, a rehearsal, and a small warehouse for every pull request');
// three small computers: lint and test feed warehouse
[[110,'lint'],[470,'test'],[1060,'warehouse']].forEach(([x,m])=>{
  rect(x,1050,300,210,{strokeWidth:3.2});rect(x+22,1072,256,166,{strokeWidth:1.8});
  line(x+150,1260,x+150,1300);line(x+90,1302,x+210,1302);text(m,x+150,1380,52);});
cyl(1150,900,120,140);
curve([[260,1420],[420,1540],[730,1570]],{strokeWidth:3.4});curve([[620,1420],[660,1520],[730,1570]],{strokeWidth:3.4});
arrow([[730,1570],[990,1540],[1180,1420]],{stroke:BLUE,strokeWidth:3.6});
signature();
