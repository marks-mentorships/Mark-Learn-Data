// size: 1500x2000
// out: comics/docker/images/1-06-life-of-a-container.png
// kit: tools/comic-kit.js
// Reader gets: a stopped container still exists with its name and files until you remove it, and only docker ps -a shows it.
cCaption('stopped is not gone',150,{size:70});
[[330,'running'],[830,'exited'],[1320,'gone']].forEach(([x,t],i)=>{rect(x-130,450,260,130,i===2?{strokeLineDash:[10,14],stroke:GREY}:{});text(t,x,532,50,'middle',i===2?GREY:INK);});
text('docker run -d',210,310,40);text('in the background',210,360,38,'middle',GREY);arrow([[200,385],[230,420],[280,445]]);
text('docker stop',580,375,40);arrow([[420,440],[580,400],[740,440]]);
text('docker start',580,690,40);arrow([[740,590],[580,635],[420,590]],{stroke:BLUE,strokeWidth:3.6});
text('docker rm',1075,480,40);arrow([[965,515],[1070,510],[1180,515]]);
const ty=frame(40,730,1420,550,'terminal');
text('$ docker run -d --name homestay-web nginx:1.30.9-alpine',80,ty+60,38,'start');
text('$ docker stop homestay-web',80,ty+120,38,'start');
text('$ docker ps',80,ty+180,38,'start');text('NAMES',80,ty+235,38,'start');text('STATUS',520,ty+235,38,'start');
text('$ docker ps -a',80,ty+305,38,'start');text('NAMES',80,ty+360,38,'start');text('STATUS',520,ty+360,38,'start');
highlight(65,ty+378,960,58);
text('homestay-web',80,ty+420,38,'start');text('Exited (0) 5 seconds ago',520,ty+420,38,'start');
text('two of the columns',1420,ty+465,38,'end',GREY);
const gy=1935,s=0.39,head=gy-790*s;
person(190,gy,{s,mood:'unsure',look:1});person(1170,gy,{s,mood:'neutral',look:-1});
cBubble('the list is empty. where did it go?',360,1430,{to:[200,head],size:44,maxW:460});
cBubble('add -a. it still owns its name until you remove it.',1080,1410,{to:[1160,head],size:44,maxW:600});
cLabel('an',225,1790);cLabel('tuan',1135,1790,{side:'left'});
signature();
