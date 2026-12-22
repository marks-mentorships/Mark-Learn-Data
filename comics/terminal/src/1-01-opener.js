// size: 1500x2000
// out: comics/terminal/images/1-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 1 is about opening a terminal and moving around your computer by typing.
cChapter('chapter 1','find your way around','an opens a terminal for the first time');
const fold=(x,y,n)=>{rect(x,y+30,200,120,{strokeWidth:3});line(x,y+30,x+14,y);line(x+14,y,x+84,y);line(x+84,y,x+98,y+30);text(n,x+100,y+210,46);};
fold(650,880,'homestay');fold(330,1210,'exports');fold(970,1210,'sheets');fold(330,1540,'2020');fold(970,1540,'old');
line(690,1105,470,1195);line(810,1105,1030,1195);line(430,1430,430,1525);line(1070,1430,1070,1525);
line(535,1630,640,1630);
rect(650,1545,120,160,{strokeWidth:3});text('?',710,1655,90);
const p=[[640,975],[430,1000],[260,1180],[255,1420],[300,1640],[300,1780],[500,1820],[660,1730]];
curve(p,{stroke:BLUE,strokeWidth:5,strokeLineDash:[6,18],roughness:0.6,disableMultiStroke:true});
signature();
