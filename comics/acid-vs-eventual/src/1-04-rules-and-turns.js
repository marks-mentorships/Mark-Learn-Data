// size: 1500x2000
// out: comics/acid-vs-eventual/images/1-04-rules-and-turns.png
// kit: tools/comic-kit.js
// kit: comics/acid-vs-eventual/kit.js
// Reader gets: consistent, the C: a rule such as "one night, one booking" holds after each change, once it is set in the database (a unique constraint). isolated, the I: two guests in the same second do not see each other’s half-done work.
cCaption('what if two guests want 9 july at once?\nthe rule lets only one in.',130,{size:64,maxW:1400});
acid(478,290,1,2);
const s=0.42;person(285,770,{s,look:1,mood:'happy'});person(1215,770,{s,look:-1,mood:'happy'});
cLabel('tam',285-75*s,640,{side:'left'});cLabel('wei',1215+75*s,640);
rect(510,490,480,250,{strokeWidth:3.6});text('a rule in the database',750,550,42,'middle',GREY);lines(['one night,','one booking'],750,625,60,72,'middle');
const step=(x,y,h,ls,o={})=>{rect(x,y,470,h,Object.assign({strokeWidth:3.2,fill:'#fff',fillStyle:'solid'},o));ls.forEach((l,i)=>text(l,x+235,y+h/2+16+(i-(ls.length-1)/2)*62,48));};
line(285,785,285,1300,{strokeWidth:2.6});line(1215,785,1215,1480,{strokeWidth:2.6});
step(50,820,110,['book 9 july']);step(980,820,110,['book 9 july']);
step(50,980,200,['9 july written,','not finished yet']);
step(980,980,360,['waits'],{strokeLineDash:[16,12]});
step(50,1230,110,['finished: booked']);step(980,1400,170,['refused:','already booked']);
arrow([[530,1290],[750,1300],[970,1290]],{stroke:BLUE});
text('isolated',750,1010,56);lines(['wei does not see','the half-done','work of tam'],750,1070,42,54,'middle');
text('consistent',750,1420,56);lines(['the rule holds','after each change'],750,1480,42,54,'middle');
strip(350,1630,200,170,'booked',{day:62,size:46});
text('by default, Postgres only hides unfinished work.',620,1870,42,'middle',GREY);
text('without the rule, both bookings would go in.',620,1928,42,'middle',GREY);
signature();
