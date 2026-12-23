// size: 1500x2000
// out: comics/sql/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 is about comparing a row with the rows around it, and seeing what the database does with a query.
cChapter('chapter 4','look across, look inside','one last report for linh');
rect(120,1000,500,560);
for(let i=1;i<7;i++)line(120,1000+i*80,620,1000+i*80,{strokeWidth:2,stroke:GREY});
line(330,1000,330,1560,{strokeWidth:2,stroke:GREY});
rect(95,1150,550,260,{strokeWidth:6});line(370,1150,370,1410,{strokeWidth:4});
rect(980,1030,240,150);rect(830,1340,230,150);rect(1140,1340,230,150);
line(945,1340,1060,1180);line(1255,1340,1140,1180);
ell(1100,1105,400,400,{stroke:BLUE,strokeWidth:8});
line(1235,1255,1380,1330,{stroke:BLUE,strokeWidth:22});
signature();
