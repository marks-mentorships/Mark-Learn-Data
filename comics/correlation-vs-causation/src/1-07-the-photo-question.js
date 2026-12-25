// size: 1500x2000
// out: comics/correlation-vs-causation/images/1-07-the-photo-question.png
// kit: tools/comic-kit.js
// kit: comics/correlation-vs-causation/kit.js
// Reader gets: the third thing may be in no table. A host who cares adds photos and also answers fast, so photos and bookings go up together (omitted variable).
cCaption('what if more photos come with more bookings?\nlinh wants photos for all homes.',150,{size:62,maxW:1480});
const hy=900,hs=0.66;
line(640,hy+6,860,hy+6,{strokeWidth:6});
ccString([[721,695],[535,870],[330,1040]]);ccString([[721,695],[676,810],[668,920],[750,1040]]);ccString([[779,695],[965,870],[1170,1040]]);
person(750,hy,{s:hs,mood:'happy'});
highlight(830,440,480,84);text('a host who cares',1070,500,54);
text('host: rents out a home',1070,570,42,'middle',GREY);text('no table says who cares',1070,626,42,'middle',GREY);
ccTag('photos',330,1040,320,120,58);ccTag('fast answers',750,1040,430,120,56);ccTag('bookings',1170,1040,320,120,58);
arrow([[350,1180],[520,1240],[750,1255],[980,1240],[1130,1195]],{strokeWidth:3.4,strokeLineDash:[16,14],disableMultiStroke:true});
rect(712,1205,76,92,{stroke:'none',fill:'#fff',fillStyle:'solid'});text('?',750,1285,90);
const gy=1800,s=0.62,head=gy-790*s;
person(220,gy,{s,look:1,mood:'happy'});person(1270,gy,{s,look:-1,mood:'neutral'});
cBubble('i will pay for photos\nof all 24 homes!',620,1430,{to:[262,head+40],size:46,maxW:560});
cBubble('maybe the host brings\nthe guests. then you pay\nfor nothing.',780,1738,{to:[1210,head+90],size:46,maxW:680});
text('linh, founder',230,1868,46);text('an',1270,1868,46);
signature();
