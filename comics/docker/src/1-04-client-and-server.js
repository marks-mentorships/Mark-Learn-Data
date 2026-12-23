// size: 1500x2000
// out: comics/docker/images/1-04-client-and-server.png
// kit: tools/comic-kit.js
// Reader gets: the docker command only sends requests; a server in the background does the work, and it runs Linux.
cCaption('docker has two parts. the one you type, and the one that works.',150,{size:64,maxW:1200});
rect(30,370,1440,900,{strokeWidth:4});text('an\u2019s mac',750,440,54);
text('client: the docker command',520,515,40);
const ty=frame(70,540,900,330,'terminal');
highlight(208,ty+197,88,54);
text('$ docker version \\',100,ty+70,38,'start');text("  --format '{{.Server.Version}} {{.Server.Os}}'",100,ty+150,38,'start');text('29.8.2 linux',100,ty+235,38,'start');
text('a small linux virtual machine',1070,935,38);
rect(700,960,740,280,{strokeWidth:2.8});
rect(760,985,620,235,{strokeWidth:3});text('server: builds and runs',1070,1045,40);
[790,1090].forEach(x=>{rect(x,1080,260,110,{strokeWidth:2.6});text('container',x+130,1148,38);});
arrow([[430,885],[520,1060],[745,1100]],{stroke:BLUE,strokeWidth:3.6});
text('please run this',300,1070,42);
['no server? docker is not started.','open it and wait'].forEach((t,i)=>text(t,370,1160+i*52,38,'middle',GREY));
const gy=1925,s=0.41,head=gy-790*s;
person(200,gy,{s,mood:'happy',look:1});person(1170,gy,{s,mood:'neutral',look:-1});
cBubble('why does my mac say linux?',390,1425,{to:[210,head],size:44,maxW:420});
cBubble('containers are linux. your mac keeps a small one.',1070,1400,{to:[1160,head],size:44,maxW:600});
cLabel('an',235,1770);cLabel('tuan',1135,1770,{side:'left'});
signature();
