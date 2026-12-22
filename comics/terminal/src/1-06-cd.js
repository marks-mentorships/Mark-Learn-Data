// size: 1500x2000
// out: comics/terminal/images/1-06-cd.png
// kit: tools/comic-kit.js
// Reader gets: cd moves you into a folder, cd .. moves one folder up, and cd alone takes you home.
cCaption('cd means: go there.',170,{size:70});
const ty=frame(50,300,760,740,'terminal');
highlight(80,ty+332,190,56);
lines(['$ cd exports','$ pwd','/Users/an/homestay/exports','$ cd ..','$ pwd','/Users/an/homestay'],90,ty+100,42,92);
const box=(y,t)=>{rect(1000,y,340,110,{strokeWidth:3});text(t,1170,y+72,48);};
box(400,'/Users/an');text('home, also written ~',1170,365,40,'middle',GREY);
box(640,'homestay');box(940,'exports');
line(1170,510,1170,640);
arrow([[1070,755],[1045,845],[1070,935]]);text('cd exports',1030,855,40,'end');
arrow([[1270,935],[1295,845],[1270,755]],{stroke:BLUE,strokeWidth:3.4});text('cd ..',1315,855,40,'start');
text('lost? type cd and you are home.',750,1120,50);
const gy=1890,s=0.5,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});person(1150,gy,{s,look:-1});
text('an',330,gy+80,48);text('tuan',1150,gy+80,48);
cBubble('two dots go up one folder.',370,1300,{to:[335,head],size:46,maxW:400});
cBubble('and plain cd always takes you home.',1080,1300,{to:[1145,head],size:46,maxW:560});
signature();
