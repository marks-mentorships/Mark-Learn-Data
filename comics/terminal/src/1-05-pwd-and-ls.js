// size: 1500x2000
// out: comics/terminal/images/1-05-pwd-and-ls.png
// kit: tools/comic-kit.js
// Reader gets: the terminal always stands in one folder; pwd says which one, and ls says what is in it.
cCaption('the terminal always stands inside one folder. two commands tell you about it.',170,{size:64});
const ty=frame(60,400,960,460,'terminal','homestay');
highlight(90,ty+127,470,48);
lines(['$ pwd','/Users/an/homestay','$ ls'],95,ty+90,42,75);
['README.txt','exports','server.log','sheets'].forEach((s,i)=>text(s,[95,370,590,840][i],ty+315,42,'start'));
text('pwd: where am i?',1070,ty+100,44,'start');
text('ls: what is here?',1070,ty+260,44,'start');
// the folder as an open box
const bx=600,by=1190;
line(bx,by,bx,by+520);line(bx,by+520,bx+820,by+520);line(bx+820,by+520,bx+820,by);
line(bx,by,bx-40,by-60);line(bx+820,by,bx+860,by-60);
text('homestay',bx+410,by-20,52);
const file=(x,y,n)=>{rect(x,y,150,170);[50,85,120].forEach(d=>line(x+25,y+d,x+125,y+d,{strokeWidth:1.8}));text(n,x+75,y+220,40);};
const dir=(x,y,n)=>{rect(x,y+35,210,135);line(x,y+35,x+15,y+5);line(x+15,y+5,x+85,y+5);line(x+85,y+5,x+100,y+35);text(n,x+105,y+220,40);};
file(bx+160,by+20,'README.txt');file(bx+500,by+20,'server.log');
dir(bx+130,by+265,'exports');dir(bx+470,by+265,'sheets');
const gy=1800,s=0.66;
person(230,gy,{s,pose:'point',look:1,mood:'happy',to:[520,1300]});
text('an',230,gy+75,48);
cBubble('it is my file window, but in words.',310,1060,{to:[235,gy-790*s],size:46,maxW:340});
signature();
