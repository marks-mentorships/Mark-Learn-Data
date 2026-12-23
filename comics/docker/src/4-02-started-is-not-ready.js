// size: 1500x2000
// out: comics/docker/images/4-02-started-is-not-ready.png
// kit: tools/comic-kit.js
// Reader gets: a container counts as up as soon as its program starts, but the database inside may need a few more seconds.
const box4=(x,y,w,h,o={})=>{rect(x,y,w,h,o);line(x,y,x-28,y-28,o);line(x+w,y,x+w+28,y-28,o);};
const cross4=(x,y,r,o={strokeWidth:5})=>{line(x-r,y-r,x+r,y+r,o);line(x-r,y+r,x+r,y-r,o);};
const tick4=(x,y,r,o={strokeWidth:5})=>{curve([[x-r,y],[x-r*0.3,y+r*0.7],[x+r,y-r*0.8]],o);};
const heart4=(x,y,r,c=INK)=>curve([[x,y+r],[x-r,y],[x-r*0.9,y-r*0.7],[x-r*0.4,y-r*0.8],[x,y-r*0.3],[x+r*0.4,y-r*0.8],[x+r*0.9,y-r*0.7],[x+r,y],[x,y+r]],{stroke:c,strokeWidth:5,roughness:0.6});

cCaption('an takes the retry loop out of the loader. the loader now asks once, and too early.',120,{size:60,maxW:1250});
rect(60,330,1380,100,{strokeWidth:3});
text('depends_on: [db]',100,395,42,'start');text('this only orders the starts',640,395,40,'start',GREY);
text('db',90,585,50,'start');rect(200,540,960,70);rect(1160,540,260,70);
text('started',200,510,38,'start',GREY);text('preparing its folder',760,590,40);text('ready',1290,590,42);
text('load',90,765,50,'start');rect(260,720,240,70);text('started',380,768,40);
arrow([[430,715],[470,670],[480,620]],{stroke:BLUE});cross4(535,665,24);
text('ended',540,768,40,'start');
frame(60,840,1380,470,'terminal');
text('$ docker compose ps -a',100,970,40,'start');
text('NAME',100,1030,40,'start');text('STATUS',620,1030,40,'start');
text('homestay-db-1',100,1085,40,'start');text('Up 4 seconds',620,1085,40,'start');
highlight(610,1105,170,54);
text('homestay-load-1',100,1140,40,'start');text('Exited (1) 3 seconds ago',620,1140,40,'start');
text('$ docker compose logs load',100,1205,40,'start');
text('load-1  | ... port 5432 failed: Connection refused',100,1265,40,'start');
text('first start, with an empty volume',80,1370,38,'start',GREY);text('two of the columns',1420,1370,38,'end',GREY);
const gy=1880,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'unsure',look:1});person(1350,gy,{s,mood:'neutral',look:-1});
cBubble('but the database was up!',530,1530,{to:[210,head+20],size:46,maxW:420});
cBubble('up means started. it does not mean ready.',880,1770,{to:[1285,head+40],size:44,maxW:480});
text('an',140,1945,44);text('tuan',1230,1870,44,'end');line(1240,1855,1300,1855,{strokeWidth:2.6});
signature();
