// size: 1500x2000
// out: comics/docker/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 is about building quickly and running several containers from one file.
cChapter('chapter 3','fast builds, one file','an builds many times a day, and one box is no longer enough');
// five flat layers
for(let i=0;i<5;i++)rect(160,1500-i*78,440,62,{fill:'#fff',fillStyle:'solid'});
text('layers',380,1640,42,'middle',GREY);
// compose.yaml joined to two boxes
rect(720,1140,320,420);line(760,1270,1000,1270,{stroke:GREY,strokeWidth:2});
[1320,1370,1420,1470].forEach(y=>line(760,y,960,y,{stroke:GREY,strokeWidth:2}));
text('compose.yaml',880,1225,44);
[['db',1130],['load',1420]].forEach(([n,y])=>{rect(1180,y,230,150);text(n,1295,y+90,52);});
line(1040,1300,1180,1205,{stroke:BLUE,strokeWidth:3.6});line(1040,1400,1180,1495);
signature();
