// size: 1500x2000
// out: comics/streaming/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is about writing down every change as an event, in a log.
cChapter('chapter 1','every change, written down','an gets events instead of a nightly copy');
// left: a moon over one small table
curve([[330,900],[270,930],[250,1000],[290,1070],[370,1085],[320,1040],[305,975],[330,900]],{strokeWidth:3});
rect(150,1220,430,200,{strokeWidth:3});line(150,1285,580,1285);
[293,436].forEach(x=>line(x,1220,x,1420,{strokeWidth:1.8,stroke:GREY}));
[1330,1375].forEach(y=>line(150,y,580,y,{strokeWidth:1.6,stroke:GREY}));
text('once a night',365,1600,56);
// right: a phone that drops boxes into a row
rect(880,880,170,300,{strokeWidth:3});line(935,910,995,910,{strokeWidth:2.4});ell(965,1140,32,32,{strokeWidth:2.4});
[[1100,1100],[1180,1210]].forEach(([x,y])=>rect(x,y,60,60,{strokeWidth:2.8}));
[0,1,2,3,4].forEach(i=>rect(800+i*120,1360,105,100,{strokeWidth:3}));
arrow([[1060,1010],[1210,1060],[1300,1180],[1330,1340]],{stroke:BLUE,strokeWidth:3.4});
text('as it happens',1090,1600,56);
signature();
