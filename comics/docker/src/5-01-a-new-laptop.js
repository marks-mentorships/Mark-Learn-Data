// size: 1500x2000
// out: comics/docker/images/5-01-a-new-laptop.png
// kit: tools/comic-kit.js
// Reader gets: with Docker installed, a new laptop needs one settings file and one command to run the database, the loader and the API.
const box4=(x,y,w,h,o={})=>{rect(x,y,w,h,o);line(x,y,x-28,y-28,o);line(x+w,y,x+w+28,y-28,o);};
const cross4=(x,y,r,o={strokeWidth:5})=>{line(x-r,y-r,x+r,y+r,o);line(x-r,y+r,x+r,y-r,o);};
const tick4=(x,y,r,o={strokeWidth:5})=>{curve([[x-r,y],[x-r*0.3,y+r*0.7],[x+r,y-r*0.8]],o);};
const heart4=(x,y,r,c=INK)=>curve([[x,y+r],[x-r,y],[x-r*0.9,y-r*0.7],[x-r*0.4,y-r*0.8],[x,y-r*0.3],[x+r*0.4,y-r*0.8],[x+r*0.9,y-r*0.7],[x+r,y],[x,y+r]],{stroke:c,strokeWidth:5,roughness:0.6});

cCaption('epilogue: bao has a new laptop, with git, docker and nothing else',120,{size:62,maxW:1200});
frame(60,320,1380,290,'terminal','homestay');
text('$ cp env.example .env',110,460,44,'start');
highlight(100,500,660,60);
text('$ docker compose up -d --build',110,545,44,'start');
arrow([[750,625],[740,670],[750,720]],{stroke:BLUE});
frame(60,740,1380,200,'browser','localhost:18088/cities');
text('{"Da Lat": 58, "Da Nang": 43, "Hanoi": 44, "Hoi An": 51}',750,875,40);
[70,270].forEach(x=>{rect(x+15,970,130,90,{stroke:GREY,strokeWidth:2.4});line(x,1075,x+160,1075,{stroke:GREY,strokeWidth:2.4});tick4(x+80,1015,28,{stroke:GREY,strokeWidth:4});});
const gy=1880;
person(150,gy,{s:0.55,mood:'happy',look:1});
line(280,1650,520,1650,{strokeWidth:4});line(300,1650,295,1885);line(500,1650,505,1885);
rect(340,1540,130,95);line(320,1645,495,1645,{strokeWidth:4});
person(850,gy,{s:0.55,mood:'happy',look:-1});
person(1330,1810,{s:0.4,mood:'happy',look:-1});
cBubble('do i need python for this?',330,1230,{to:[160,gy-790*0.55],size:44,maxW:380});
cBubble('no. it is in the box.',810,1240,{to:[848,gy-790*0.55-5],size:46,maxW:340});
cBubble('it works on every machine.',1250,1150,{to:[1325,1810-790*0.4],size:44,maxW:320,think:true});
text('bao',150,1945,44);text('an',850,1945,44);text('tuan',1330,1870,40);
signature();
