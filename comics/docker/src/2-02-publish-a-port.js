// size: 1500x2000
// out: comics/docker/images/2-02-publish-a-port.png
// kit: tools/comic-kit.js
// Reader gets: a container's port is closed to your computer until you publish it with -p, your port first and the container's port second.
cCaption('the web server runs. an\u2019s browser finds nothing. the box has no door yet.',130,{size:60,maxW:1320});
frame(90,260,1320,240,'terminal');
highlight(372,431,193,54);
lines(['$ docker run -d --name homestay-web \\','  -p 127.0.0.1:18088:80 nginx:1.30.9-alpine'],140,400,44,68,'start');
frame(90,525,660,200,'browser','localhost:18088');
text('Welcome to nginx!',420,675,50);
rect(60,765,720,310,{strokeWidth:2.4}); text('an\u2019s computer',90,815,40,'start',GREY);
arrow([[595,728],[603,755],[595,790]]);
const door=(x,n)=>{rect(x,800,150,190,{strokeWidth:3.5}); text(n,x+70,905,44); ell(x+128,950,16,16,{fill:INK,fillStyle:'solid'});};
text('127.0.0.1',280,910,44); text('only this computer',280,970,38,'middle',GREY);
door(520,'18088'); text('my port',595,1045,38,'middle',GREY);
rect(890,765,540,310); text('homestay-web',1235,840,44);
door(890,'80'); text('the box\u2019s port',1035,1045,38,'middle',GREY);
arrow([[685,895],[780,885],[878,895]],{stroke:BLUE,strokeWidth:4.5});
const gy=1885,s=0.45,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1}); person(1170,gy,{s,look:-1});
cBubble('my door first, then the box\u2019s door.',370,1280,{to:[330,head-4],size:46,maxW:440});
cBubble('without 127.0.0.1, others on your wi-fi may knock too.',1080,1270,{to:[1170,head-4],size:44,maxW:560});
cLabel('an',370,1740); cLabel('tuan',1130,1740,{side:'left'});
signature();
