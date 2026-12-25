// size: 1500x2000
// out: comics/correlation-vs-causation/images/1-05-the-other-way-round.png
// kit: tools/comic-kit.js
// kit: comics/correlation-vs-causation/kit.js
// Reader gets: the arrow can point the other way (reverse causation). Reviews may bring guests, but guests also write the reviews: Sunrise Suite had 8 bookings before its first one.
cCaption('homes with more reviews get more bookings.\nwho pulls whom?',150,{size:64,maxW:1400});
rect(110,480,360,150,{strokeWidth:3.6});text('reviews',290,578,68);
rect(1030,480,360,150,{strokeWidth:3.6});text('bookings',1210,578,68);
text('r = 0.94',750,572,60);
arrow([[290,465],[480,370],[750,345],[1020,370],[1195,455]],{strokeWidth:4});
arrow([[1210,645],[1020,740],[750,765],[480,740],[305,655]],{strokeWidth:4,stroke:BLUE});
text('reviews bring guests?',750,430,48);text('guests write reviews?',750,710,48);
text('Sunrise Suite: the first bookings',110,900,50,'start');
const days=[['23','dec'],['15','jan'],['10','feb'],['13','feb'],['13','feb'],['17','feb'],['21','feb'],['26','feb']];
highlight(1140,932,280,184);
days.forEach(([d,m],i)=>{const x=110+i*128;rect(x,945,112,160,{strokeWidth:3});text(d,x+56,1015,56);text(m,x+56,1072,42);});
rect(1150,945,260,160,{strokeWidth:3.6});text('27 feb',1280,1012,50);text('first review',1280,1070,40);
line(110,1130,110,1152,{strokeWidth:2.8});line(110,1152,1118,1152,{strokeWidth:2.8});line(1118,1152,1118,1130,{strokeWidth:2.8});
text('8 bookings, and no review to read',612,1218,48);
text('reverse causation',750,812,42,'middle',GREY);
const gy=1800,s=0.62,head=gy-790*s;
person(220,gy,{s,look:1,mood:'happy'});person(1280,gy,{s,look:-1,mood:'happy'});
cBubble('more reviews,\nmore guests!',560,1378,{to:[262,head+30],size:44,maxW:560});
cBubble('here the bookings came first.\nlater, both can be true.',740,1648,{to:[1220,head+80],size:44,maxW:760});
text('hoa, marketing',250,1868,46);text('an',1280,1868,46);
signature();
