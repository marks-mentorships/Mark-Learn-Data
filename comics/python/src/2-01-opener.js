// size: 1500x2000
// out: comics/python/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 is about naming pieces of work and using them on real files.
cChapter('chapter 2','functions and files','an stops copying code, and opens the real files');
[['app.log',900],['bookings.csv',1130],['reviews.json',1360]].forEach(([n,y])=>{
  rect(80,y,350,170);text(n,255,y+100,44);});
arrow([[450,985],[520,1040],[590,1150]]);
arrow([[450,1215],[520,1215],[590,1215]]);
arrow([[450,1445],[520,1390],[590,1280]]);
rect(610,1110,270,210,{strokeWidth:4});text('def',745,1240,80);
arrow([[900,1215],[980,1205],[1060,1215]],{stroke:BLUE,strokeWidth:3.6});
[3,2,1,0].forEach(i=>rect(1100+i*16,1130+i*22,250,130,{fill:'#fff',fillStyle:'solid'}));
[0,1,2].forEach(i=>line(1135,1165+i*30,1315,1165+i*30,{strokeWidth:2,stroke:GREY}));
signature();
