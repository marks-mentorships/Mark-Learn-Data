// size: 1500x2000
// out: comics/docker/images/4-10-read-a-big-one.png
// kit: tools/comic-kit.js
// Reader gets: a big compose file is read by its services first: for each one ask which image, which command, which ports, and what it waits for.
const box4=(x,y,w,h,o={})=>{rect(x,y,w,h,o);line(x,y,x-28,y-28,o);line(x+w,y,x+w+28,y-28,o);};
const cross4=(x,y,r,o={strokeWidth:5})=>{line(x-r,y-r,x+r,y+r,o);line(x-r,y+r,x+r,y-r,o);};
const tick4=(x,y,r,o={strokeWidth:5})=>{curve([[x-r,y],[x-r*0.3,y+r*0.7],[x+r,y-r*0.8]],o);};
const heart4=(x,y,r,c=INK)=>curve([[x,y+r],[x-r,y],[x-r*0.9,y-r*0.7],[x-r*0.4,y-r*0.8],[x,y-r*0.3],[x+r*0.4,y-r*0.8],[x+r*0.9,y-r*0.7],[x+r,y],[x,y+r]],{stroke:c,strokeWidth:5,roughness:0.6});

cCaption('tuan sends a stack that an did not write. an starts with the names.',120,{size:60,maxW:1200});
frame(60,290,1380,430,'terminal');
text('$ docker compose -f stack.yaml config --services',100,405,38,'start');
['metadata','init','scheduler','worker','web'].forEach((n,i)=>text(n,100,465+i*52,38,'start'));
text('it starts nothing. the order can differ.',1400,570,38,'end',GREY);
box4(70,960,270,170);text('metadata',205,1025,44);text('postgres',190,1080,38,'middle',GREY);heart4(310,1090,20);
const node4=(x,y,n)=>{box4(x,y,250,110);text(n,x+125,y+70,44);};
node4(700,830,'init');node4(700,1010,'worker');node4(700,1190,'web');node4(1180,830,'scheduler');
arrow([[345,975],[520,915],[690,885]]);arrow([[345,1050],[520,1062],[690,1065]]);arrow([[345,1115],[520,1190],[690,1245]]);
text('waits for healthy',480,868,38,'middle',GREY);text('waits for healthy',515,1035,38,'middle',GREY);text('waits for healthy',430,1262,38,'middle',GREY);
arrow([[955,885],[1070,880],[1170,885]]);text('runs once',1067,860,38,'middle',GREY);
curve([[205,940],[420,790],[850,765],[1305,800]],{strokeWidth:1.6});
rect(980,1210,80,100);ell(1043,1265,10,10,{fill:INK,fillStyle:'solid'});text('18090',1020,1360,40);
rect(1100,990,310,110,{strokeLineDash:[14,12],roughness:0.8});text('monitor',1255,1060,44);
lines(['profile debug: off,','so it is not in the list'],1255,1145,38,48,'middle',GREY);
highlight(80,1494,540,56);
['which image?','which command?','which ports?','what does it wait for?'].forEach((q,i)=>text(q,90,1360+i*58,42,'start'));
const gy=1890,s=0.5,head=gy-790*s;
person(1330,gy,{s,mood:'happy',look:-1});
cBubble('five services, four questions. now it is not scary.',800,1700,{to:[1265,head+30],size:46,maxW:520});
text('an',1215,1760,44,'end');line(1230,1745,1290,1745,{strokeWidth:2.6});
signature();
