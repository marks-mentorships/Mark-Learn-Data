// size: 1500x2000
// out: comics/single-node-vs-distributed/images/1-03-memory-is-not-the-end.png
// kit: tools/comic-kit.js
// kit: comics/single-node-vs-distributed/kit.js
// Reader gets: some engines work in pieces and park what does not fit on disk. This is called a spill, and it lets a job finish with less memory than it needs.
cCaption('bao\u2019s wall is memory. so let the worker use the drawers.',130,{size:64,maxW:1200});
[[400,722,-2],[408,686,3],[398,650,-3]].forEach(([x,y,a])=>snvPaper(x,y,250,34,a));
text('200 MB of memory',400,600,46);
snvCore(790,745,1.6);
const d=snvDesk(180,745,860,440,{drawers:2,open:0,pw:540});
highlight(284,880,416,72);text('450 MB on disk',492,934,50);
arrow([[255,690],[95,760],[80,880],[185,960]],{strokeWidth:3.4});
arrow([[790,960],[890,900],[880,815]],{strokeWidth:3.4});
text('this is',878,1050,46);text('a spill',878,1108,46);
person(1260,1185,{s:0.72,mood:'happy',look:-1});
cBubble('slower, but the same answer.',1190,400,{to:[1258,612],size:50,maxW:400});
cLabel('an',1315,1000);
// the three runs
text('who booked the same home more than once?',85,1262,44,'start');
const cols=[[85,'start'],[590,'start'],[985,'start'],[1310,'middle']],row=(cs,y,c)=>cs.forEach((t,i)=>t&&text(t,cols[i][0],y,44,cols[i][1],c));
rect(60,1290,1380,410,{strokeWidth:3});line(60,1385,1440,1385,{strokeWidth:2.4});
row(['memory','parked on disk','time','answer'],1355,GREY);
row(['620 MB, no limit','nothing','0.10 s'],1460);snvTick(1310,1445,0.9);
row(['200 MB, our limit','450 MB','0.40 s'],1555);snvTick(1310,1540,0.9);
row(['50 MB, our limit','Out of Memory Error'],1650);snvCross(1310,1635,0.8);
text('too little memory still fails.',W/2,1790,50);
text('measured on one laptop, 10 million made-up bookings',W/2,1860,38,'middle',GREY);
signature();
