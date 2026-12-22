// size: 1500x2000
// out: comics/terminal/images/4-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 4 is about installing tools and connecting your computer safely to GitHub.
cChapter('chapter 4','tools and keys','the work leaves an\u2019s laptop');
// laptop
rect(110,930,500,340);rect(135,955,450,290,{strokeWidth:2});
curve([[110,1270],[60,1330],[660,1330],[610,1270]],{strokeWidth:3});line(60,1330,660,1330);
text('homestay',360,1115,58);
const by=frame(900,900,500,420,'browser','github.com');
text('your code,',1150,by+150,48,'middle',GREY);text('online',1150,by+215,48,'middle',GREY);
arrow([[640,1090],[750,1060],[885,1090]],{stroke:BLUE,strokeWidth:4});
// key on the arrow
ell(720,985,60,60);line(750,985,830,985);line(805,985,805,1015);line(828,985,828,1010);
// open toolbox: tags first, then the box over them so they stick out of it
[['brew',195,1480,120],['uv',325,1450,90],['gh',425,1485,90]].forEach(([t,x,y,wd])=>{rect(x,y,wd,130,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid'});text(t,x+wd/2,y+55,42);});
rect(160,1570,400,170,{fill:'#fff',fillStyle:'solid'});line(160,1620,560,1620,{strokeWidth:2});
signature();
