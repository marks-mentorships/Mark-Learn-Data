// size: 1500x2000
// out: comics/sql/images/3-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 3 is about splitting a question into steps, not counting twice, and not losing a day.
cChapter('chapter 3','steps, grain and time','now linh asks about money and months');
// stairs
[[100,1300],[220,1210],[340,1120]].forEach(([x,y])=>rect(x,y,120,1390-y,{strokeWidth:3}));
// one card, two identical shadows behind it
[[660,1080],[630,1115]].forEach(([x,y])=>rect(x,y,220,240,{stroke:GREY,fill:'#fff',fillStyle:'solid',strokeWidth:2.4}));
rect(600,1150,220,240,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});
[1210,1260,1310].forEach(y=>line(635,y,785,y,{strokeWidth:2.6}));
// calendar page with a torn-off corner
[[1070,1100,1400,1100],[1070,1100,1070,1390],[1400,1100,1400,1290],[1070,1390,1300,1390],[1070,1175,1400,1175]].forEach(l=>line(...l,{strokeWidth:3.2}));
text('january',1235,1157,48);
for(let r=0;r<3;r++)for(let c=0;c<4;c++)if(!(r==2&&c==3))rect(1105+c*70,1205+r*58,40,34,{stroke:GREY,strokeWidth:2});
[[1400,1290],[1365,1300],[1372,1335],[1330,1340],[1338,1370],[1300,1390]].reduce((a,b)=>(line(...a,...b,{stroke:BLUE,strokeWidth:4}),b));
signature();
