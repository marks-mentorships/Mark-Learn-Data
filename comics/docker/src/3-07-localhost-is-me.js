// size: 1500x2000
// out: comics/docker/images/3-07-localhost-is-me.png
// kit: tools/comic-kit.js
// Reader gets: inside a container, localhost means that same container, so use the other container’s name and its own port.
cCaption('an asks for localhost, and nobody answers',150,{size:66,maxW:1450});
rect(50,300,1340,720,{roughness:1});text('an\u2019s computer',90,365,46,'start');
rect(120,650,370,220);text('client',305,780,52);
rect(830,650,370,220);text('homestay-db',1015,780,48);
arrow([[210,650],[180,520],[270,465],[370,510],[390,645]],{stroke:BLUE,strokeWidth:4});
text('localhost',300,430,44);
arrow([[490,720],[660,710],[825,720]]);
text('homestay-db:5432',660,685,38);
// the two doors
rect(1180,740,40,90,{fill:'#fff',fillStyle:'solid'});text('5432',1180,725,40,'end');
rect(1370,740,40,90,{fill:'#fff',fillStyle:'solid'});text('15432',1362,725,40,'end');
arrow([[1370,785],[1300,792],[1225,785]]);
lines(['the published port is only','for my computer'],1360,930,38,48,'end',GREY);
const t=frame(100,1060,1300,300,'terminal');
highlight(128,t+158,825,58);
['localhost:5432 - no response','homestay-db:15432 - no response','homestay-db:5432 - accepting connections'].forEach((s,i)=>{const y=t+60+i*70;
  text(s,140,y,40,'start');
  if(i<2){line(1250,y-35,1295,y+5,{strokeWidth:5});line(1295,y-35,1250,y+5,{strokeWidth:5});}
  else curve([[1245,y-15],[1265,y+5],[1310,y-40]],{strokeWidth:5});});
const gy=1905,s=0.55,head=gy-790*s;
person(160,gy,{s,pose:'think',mood:'unsure',look:1});
person(1340,gy,{s,pose:'rest',mood:'neutral',look:-1});
cBubble('but localhost works in my browser.',500,1525,{to:[200,head+30],size:46,maxW:360});
cBubble('in a box, localhost is the box itself.',880,1765,{to:[1282,head+35],size:46,maxW:380});
cLabel('an',160+60*s,gy-330*s);
cLabel('tuan',1340-40*s,gy-250*s,{side:'left'});
signature();
