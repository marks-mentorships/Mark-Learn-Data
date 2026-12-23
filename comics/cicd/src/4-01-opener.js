// size: 1500x2000
// out: comics/cicd/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 is about rules for main, version numbers, and a deploy that can fail without hurting readers.
const dashed={strokeLineDash:[14,12],disableMultiStroke:true};
const sign=(x,y)=>{line(x,y,x,y+170,{strokeWidth:4});line(x-45,y+170,x+45,y+170,{strokeWidth:3});rect(x-110,y-42,220,78,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text('current',x,y+12,46);};
cChapter('chapter 4','ship it safely','from a green pull request\nto the numbers people read');
// castle gate "main"
rect(90,1100,100,450);rect(350,1100,100,450);
[90,130,170,350,390,430].forEach(x=>rect(x,1062,20,38,{strokeWidth:2.6}));
line(190,1170,350,1170);curve([[190,1550],[200,1330],[270,1270],[340,1330],[350,1550]]);
text('main',270,1240,56);
// road
line(450,1500,1420,1500);line(70,1640,1420,1640);
arrow([[400,1570],[640,1560],[860,1578],[1080,1565]],{stroke:BLUE,strokeWidth:3.6});
sign(900,1330);
arrow([[1015,1325],[1090,1280],[1150,1235]],{strokeWidth:3});
rect(1160,1130,250,140);text('1.3.0',1285,1220,62);
rect(1160,900,250,140,dashed);text('1.4.0',1285,990,62,'middle',GREY);
signature();
