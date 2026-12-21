// size: 1500x2000
// out: comics/analytics-stack/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is the big picture of how data gets from an app to an answer.
const y0=cChapter('chapter 1','high-level overview of an analytics setup','an\u2019s first week, and one simple question');
// doodle: the app, its database, a chart that does not exist yet
const dy=Math.max(y0+220,1060);
rect(240,dy,200,330,{strokeWidth:3});rect(268,dy+40,144,34,{strokeWidth:2});
line(272,dy+115,410,dy+115,{strokeWidth:2});line(272,dy+160,380,dy+160,{strokeWidth:2});
rect(290,dy+215,100,46,{strokeWidth:2});ell(340,dy+300,26,26,{strokeWidth:2});
arrow([[470,dy+165],[525,dy+145],[585,dy+172]]);
cyl(620,dy+20,260,290);
arrow([[910,dy+165],[965,dy+145],[1025,dy+172]]);
rect(1060,dy+20,220,290,{strokeWidth:3});
[[1090,90],[1140,170],[1190,120]].forEach(([x,h])=>rect(x,dy+270-h,36,h,{fill:INK,fillStyle:'hachure',hachureGap:9,strokeWidth:2}));
line(1078,dy+272,1262,dy+272,{strokeWidth:2.4});
text('?',1170,dy-40,90,'middle',GREY);
[[340,'the app'],[750,'app db'],[1170,'an answer']].forEach(([x,s])=>text(s,x,dy+420,46,'middle',GREY));
signature();
