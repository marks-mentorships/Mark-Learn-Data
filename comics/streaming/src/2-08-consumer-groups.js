// size: 1500x2000
// out: comics/streaming/images/2-08-consumer-groups.png
// kit: tools/comic-kit.js
// Reader gets: readers with the same group id share the partitions, and every other group still gets every message.
cCaption('one reader is slow. two readers with the same group name share the work.',130,{size:62});
text('bookings',750,365,48);
const ys=[482,667,852];
ys.forEach((y,p)=>{for(let i=0;i<3;i++){rect(630+i*80,y-40,80,80,{strokeWidth:2.8,roughness:1});text(String(i),670+i*80,y+80,38,'middle',GREY);}text('partition '+p,750,y-62,38,'middle',GREY);});
const prog=(x,y,w=150,h=100)=>{rect(x-w/2,y-h/2,w,h,{fill:'#fff',fillStyle:'solid'});line(x-w/2,y-h/2+28,x+w/2,y-h/2+28,{strokeWidth:2});};
highlight(95,348,410,62);
text('group: revenue',300,395,48); text('group: alerts',1200,395,48);
ell(290,640,470,450,{strokeWidth:2.6}); ell(1210,640,470,450,{strokeWidth:2.6});
prog(270,530); prog(270,770); prog(1230,640);
[[530,482],[530,667],[770,852]].forEach(([a,b])=>line(345,a,630,b,{strokeWidth:3}));
ys.forEach(y=>line(870,y,1155,640,{strokeWidth:3}));
text('four readers, three partitions',750,995,48);
[0,1,2].forEach(i=>{const x=300+i*240;rect(x-60,1020,120,70,{roughness:1});text(String(i),x,1070,44);line(x,1092,x,1150);prog(x,1190,110,80);});
prog(1100,1190,110,80); text('zzz',1185,1140,40);
text('one waits: a partition has one reader per group',750,1300,42);
text('a reader leaves? its partitions are dealt again',750,1365,38,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1}); person(1330,gy,{s,mood:'unsure',look:-1});
cLabel('an',215,gy-190); cLabel('hoa',1285,gy-190,{side:'left'});
cBubble('does the alerts group take messages away from revenue?',860,1540,{to:[1290,head+15],size:44,maxW:490});
cBubble('no. each group gets them all.',720,1822,{to:[220,head+70],size:44,maxW:340});
signature();
