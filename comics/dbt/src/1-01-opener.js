// size: 1500x2000
// out: comics/dbt/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 turns a folder of hand-run SQL scripts into one dbt project.
const y0=cChapter('chapter 1','from scripts to a project','an has clean numbers, a folder of sql files,\nand a morning routine that breaks.');
const dy=Math.max(y0+180,1080);
[[150,-90,-12],[260,-130,0],[370,-80,12]].forEach(([x,d,k])=>{add(rc.polygon([[x,dy+d],[x+120,dy+d+k],[x+108,dy+200],[x-12,dy+200]],O({fill:'#fff',fillStyle:'solid',strokeWidth:2.6})));
  [30,60].forEach(j=>line(x+20,dy+d+j,x+95,dy+d+j,{strokeWidth:2,stroke:GREY}));});
add(rc.polygon([[100,dy+50],[260,dy+50],[290,dy+90],[540,dy+90],[540,dy+330],[100,dy+330]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3})));
text('sql scripts',320,dy+410,46);
arrow([[600,dy+200],[710,dy+175],[830,dy+200]],{stroke:BLUE,strokeWidth:3.6});
rect(880,dy,500,330,{strokeWidth:3});
rect(920,dy+50,140,80);rect(920,dy+200,140,80);rect(1190,dy+125,150,80);
arrow([[1065,dy+92],[1120,dy+120],[1184,dy+150]]);arrow([[1065,dy+240],[1120,dy+212],[1184,dy+180]]);
text('dbt project',1130,dy+410,46);
const gy=1890,s=0.44;
person(300,gy,{s,pose:'think',mood:'unsure',look:1});
cLabel('an',300-70*s,gy-380*s,{side:'left'});
signature();
