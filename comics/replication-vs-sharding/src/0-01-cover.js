// size: 1500x2000
// out: comics/replication-vs-sharding/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/replication-vs-sharding/kit.js
// Reader gets: replication is a photocopier, and every copy holds all the data. Sharding is a pair of scissors, and each machine holds a part.
text('replication vs sharding',W/2,250,122);
highlight(470,318,560,86);
text('copy it, or split it?',W/2,380,54);
line(750,520,750,1760,{strokeWidth:2.4,stroke:GREY,strokeLineDash:[14,14],disableMultiStroke:true});
// left: the photocopier makes whole notebooks
person(150,1120,{s:0.72,look:1,mood:'happy'});
rvCopier(290,850,370);
arrow([[475,1095],[475,1140],[475,1190]],{strokeWidth:3.4});
[0,1,2].forEach(i=>{const x=75+i*220;rvBook(x,1240,175,330,{});
  lines(['1, 2, 3,','4, 5, 6,','...'],x+91,1375,40,66,'middle');});
text('all guests, three times',385,1720,56);
// right: the scissors hand out the pages
person(1350,1120,{s:0.72,look:-1,mood:'happy'});
rvBook(850,790,330,240,{title:'guest 5',size:46});
lines(['booking 11','booking 44'],1040,925,46,62,'middle');
line(884,775,884,1050,{strokeWidth:2.6,strokeLineDash:[16,12],disableMultiStroke:true});
rvScissors(884,1090,0.8,0);
arrow([[1100,1080],[1100,1130],[1100,1190]],{strokeWidth:3.4});
[['4, 8,','12,'],['1, 5,','9,'],['2, 6,','10,'],['3, 7,','11,']].forEach((g,i)=>{const x=800+i*161;rvBook(x,1240,130,330,{depth:6});
  lines([...g,'...'],x+70,1375,40,66,'middle');});
text('all guests, once',1125,1720,56);
signature();
