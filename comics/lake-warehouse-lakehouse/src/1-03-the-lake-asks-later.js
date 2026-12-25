// size: 1500x2000
// out: comics/lake-warehouse-lakehouse/images/1-03-the-lake-asks-later.png
// kit: tools/comic-kit.js
// kit: comics/lake-warehouse-lakehouse/kit.js
// Reader gets: a lake is cheap storage that takes any file as it is, and somebody decides what it means when they read it. this is called schema-on-read.
cCaption('tuan\u2019s lake asks nothing. the questions come when an reads a file.',140,{size:62,maxW:1200});
// files go in
[[90,360,300,'photo.jpg'],[90,490,300,'app.log'],[90,620,300,'bookings.csv']].forEach(([x,y,w,n])=>lFile(x,y,w,90,[n],{size:44}));
arrow([[240,730],[242,900],[240,1010]],{strokeWidth:3.4});text('any file',270,850,46,'start');text('may go in.',270,905,46,'start');text('storage is cheap.',270,965,46,'start');
lWave(0,1500,1060);
[[70,1160,260,'photo.jpg',-6],[300,1290,230,'app.log',8],[80,1430,310,'bookings.csv',-4],[320,1580,260,'photo.jpg',5],[90,1700,230,'app.log',-7]].forEach(([x,y,w,n,r])=>lFile(x,y,w,90,[n],{size:42,rot:r}));
// raft, rod and line
person(760,1010,{s:0.62,mood:'unsure',look:1});
[0,1,2].forEach(i=>rect(620+i*4,1008+i*22,430,22,{strokeWidth:2.6,fill:'#fff',fillStyle:'solid'}));
cLabel('an',725,860,{side:'left'});
line(787,812,1270,690,{strokeWidth:4});line(1270,690,1272,1200,{strokeWidth:1.8,roughness:0.5});
ell(1272,1212,24,24,{strokeWidth:2.4});
rect(690,1225,750,250,{strokeWidth:3.2,fill:'#fff',fillStyle:'solid'});text('bookings.csv',720,1285,42,'start',GREY);
highlight(868,1330,56,88);
[['237,',712],['7,',874],['14,',965],['3700000',1080]].forEach(([t,x])=>text(t,x,1400,76,'start'));
cBubble('what is the 7? seven nights, or guest 7?',1180,440,{to:[800,550],think:true,size:48,maxW:460});
arrow([[1010,1640],[925,1570],[897,1435]],{strokeWidth:3});
text('the file does not say.',1050,1695,46);text('somebody must know: it is the guest.',1050,1760,46);
text('meaning comes when you read: schema-on-read',640,1880,40,'middle',GREY);
text('a made-up file: four columns, no header line',640,1940,40,'middle',GREY);
signature();
