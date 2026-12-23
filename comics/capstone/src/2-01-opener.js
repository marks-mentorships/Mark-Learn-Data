// size: 1500x2000
// out: comics/capstone/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 turns raw text into clean tables that are easy to join.
cChapter('chapter 2','tables you can trust','the rows are in. now make them clean,\nand easy to join');
// messy pile
[[90,960,-30],[190,1110,35],[70,1260,-20]].forEach(([x,y,d],i)=>{
  add(rc.polygon([[x,y+d],[x+330,y],[x+330+d*0.3,y+190],[x+d*0.3,y+190+d]],O({fill:'#fff',fillStyle:'solid'})));
  text(['Hanio','12,5','"244.26"'][i],x+168,y+115,54);});
arrow([[480,1180],[540,1172],[590,1180]],{stroke:BLUE,strokeWidth:3.8});
rect(600,1125,180,110); text('dbt',690,1200,58);
arrow([[790,1180],[840,1172],[890,1180]],{stroke:BLUE,strokeWidth:3.8});
// neat star
rect(1085,1120,190,120);
[[1085,890],[920,1390],[1250,1390]].forEach(([x,y])=>rect(x,y,190,110));
line(1180,1000,1180,1120); line(1110,1240,1015,1390); line(1250,1240,1345,1390);
signature();
