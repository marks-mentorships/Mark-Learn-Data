// size: 1500x2000
// out: comics/terminal/images/1-02-terminal-and-shell.png
// kit: tools/comic-kit.js
// Reader gets: the terminal is the window, and the shell is the program inside it that reads and runs what you type.
cCaption('tuan hands over the project. it lives in a folder, and the tools for it live in a terminal.',150,{size:60,maxW:1300});
text('terminal: the window',80,450,46,'start');
line(280,475,300,550,{strokeWidth:2.4});
const ty=frame(200,550,1100,440,'terminal');
highlight(250,ty+62,500,62);
text('an@MacBook ~ % ',270,ty+110,52,'start');
rect(755,ty+68,28,54,{fill:INK,fillStyle:'solid'});
[['an',300,'who'],['MacBook',455,'which computer'],['~',640,'which folder']].forEach(([k,x,n],i)=>{
  const y=[ty+200,ty+270,ty+200][i],nx=[300,470,700][i];
  line(x,ty+132,nx,y-40,{stroke:GREY,strokeWidth:2});text(n,nx,y,40,'middle',GREY);});
text('prompt: ready, type something',270,ty+335,44,'start');
line(245,ty+320,225,ty+120,{strokeWidth:2.4});line(225,ty+120,262,ty+100,{strokeWidth:2.4});
text('shell: the program that runs your commands',750,1060,46);
line(1180,1015,1180,880,{strokeWidth:2.4});
const gy=1890,s=0.52,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
person(1150,gy,{s,pose:'think',mood:'unsure',look:-1});
text('tuan',330,gy+80,48);text('an',1150,gy+80,48);
cBubble('the window is the screen. the shell is the brain behind it.',420,1235,{to:[335,head],size:46,maxW:480});
cBubble('so where do i click?',1140,1240,{to:[1150,head],size:46,maxW:340});
signature();
