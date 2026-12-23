// size: 1500x2000
// out: comics/ingestion/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 is about a library that does much of the work, and a pipeline that runs alone every morning.
cChapter('chapter 4','it runs without you','first a library, then a clock');
// conveyor belt through the dlt box
line(80,1240,860,1240); line(80,1320,860,1320);
[130,250,370,490,610,730,820].forEach(x=>ell(x,1280,70,70,{strokeWidth:2.4}));
rect(110,1175,70,62,{strokeWidth:2.6}); rect(760,1175,70,62,{strokeWidth:2.6});
rect(290,1020,360,300,{fill:'#fff',fillStyle:'solid'}); text('dlt',470,1200,100);
arrow([[700,1205],[725,1203],[750,1205]]);
// alarm clock at 6:00
ell(1160,1150,380,380);
ell(1025,950,110,90); ell(1295,950,110,90); line(1160,960,1160,915); ell(1160,905,40,30);
line(1050,1310,1010,1380); line(1270,1310,1310,1380);
line(1160,1150,1160,1270,{strokeWidth:7}); line(1160,1150,1160,1020,{strokeWidth:4});
text('12',1160,1010,40); text('6',1160,1320,40); text('3',1315,1165,40); text('9',1005,1165,40);
text('6:00',1160,1470,60);
signature();
