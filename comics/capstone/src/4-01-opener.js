// size: 1500x2000
// out: comics/capstone/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 gives the run a schedule, the number a page, and the project a repo of its own.
const y0=cChapter('chapter 4','show it and ship it','it works on one laptop, for one person.\nnot for long');
const y=Math.max(y0+200,1000);
ell(240,y+150,260,260);line(240,y+150,240,y+60);line(240,y+150,273,y+94);text('01:00',240,y+360,50);
arrow([[410,y+150],[455,y+130],[500,y+150]],{stroke:BLUE,strokeWidth:4});
frame(530,y+20,440,280,'browser');
curve([[570,y+260],[640,y+220],[700,y+240],[770,y+180],[840,y+200],[930,y+120]]);
arrow([[1000,y+150],[1045,y+130],[1090,y+150]]);
rect(1120,y+80,300,220);line(1270,y+80,1270,y+300);line(1120,y+160,1420,y+160);
ell(1232,y+55,75,48);ell(1308,y+55,75,48);
text('homestay-stack',1270,y+360,44);
signature();
