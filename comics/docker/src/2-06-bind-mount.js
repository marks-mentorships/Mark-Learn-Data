// size: 1500x2000
// out: comics/docker/images/2-06-bind-mount.png
// kit: tools/comic-kit.js
// Reader gets: a bind mount shows a folder of your own inside the container, and ro lets the container read it but not change it.
cCaption('for files an already has, the box can look into an\u2019s own folder',130,{size:60,maxW:1200});
frame(60,270,1380,300,'terminal');
highlight(875,385,60,52);
lines(['$ docker run --rm -v "$PWD/data:/data:ro" \\','  python:3.13.18-slim-bookworm python /data/count.py','240 bookings'],110,422,42,62,'start');
[[260,'$PWD/data','my folder'],[750,'/data','where the box sees it'],[1230,'ro','read only']].forEach(([x,a,b])=>{text(a,x,645,44);text(b,x,698,38,'middle',GREY);});
const paper=(x,y,n)=>{rect(x,y,300,90,{strokeWidth:2.6});text(n,x+150,y+58,40);};
rect(90,800,200,50); text('data',190,840,42); rect(90,850,460,350);
paper(170,900,'bookings.csv'); paper(170,1040,'count.py');
rect(850,760,580,470); text('the box',1140,825,44);
rect(930,860,450,340,{strokeWidth:2.6}); line(930,930,1380,930,{strokeWidth:2}); text('/data',1155,912,42);
paper(1005,965,'bookings.csv'); paper(1005,1085,'count.py');
arrow([[560,1030],[730,1000],[918,1030]],{stroke:BLUE,strokeWidth:4.5});
text('starts with a path: my folder',W/2,1278,40,'middle',GREY);
text('a plain name: a named volume',W/2,1334,40,'middle',GREY);
const gy=1885,s=0.5,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1}); person(1350,gy,{s,mood:'happy',look:-1});
cBubble('it counted my file without a copy.',500,1520,{to:[200,head+45],size:44,maxW:380});
cBubble('and it cannot damage it.',1010,1540,{to:[1300,head+45],size:44,maxW:320});
cLabel('an',195,1740); cLabel('tuan',1305,1740,{side:'left'});
signature();
