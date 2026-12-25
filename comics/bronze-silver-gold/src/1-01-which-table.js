// size: 1500x2000
// out: comics/bronze-silver-gold/images/1-01-which-table.png
// kit: tools/comic-kit.js
// Reader gets: table names like new, clean and final do not tell you what is inside. Layers give every table a known place.
cCaption('linh asks: what did Da Nang earn in march, after ads?',130,{size:62,maxW:1000});
const y0=frame(190,300,1120,575,'browser','bookings');
text('table',250,y0+72,42,'start',GREY);text('who made it?',860,y0+72,42,'start',GREY);line(230,y0+100,1270,y0+100,{strokeWidth:2.4});
[['bookings','tuan'],['bookings_new','?'],['bookings_clean','?'],['bookings_final','?']].forEach(([t,w],i)=>{const y=y0+175+i*92;
  text(t,250,y,58,'start');text(w,860,y,w==='?'?64:52,'start');if(i<3)line(230,y+32,1270,y+32,{strokeWidth:1.4,stroke:GREY});});
text('a made-up list',1310,935,42,'end',GREY);
const gy=1747,s=0.55,h=gy-790*s;
person(230,gy,{s,look:1,mood:'happy'});person(750,gy,{s,pose:'think',mood:'unsure'});person(1250,gy,{s,look:-1,mood:'happy'});
cBubble('one number, please.',265,1107,{to:[232,h-5],size:46,maxW:300});
cBubble('four tables. which one?',750,1107,{to:[752,h-5],size:46,maxW:300});
cBubble('sort them on shelves.',1235,1107,{to:[1248,h-5],size:46,maxW:300});
text('linh, founder',230,1811,44);text('an, analyst',750,1811,44);text('tuan, engineer',1235,1811,44);
signature();
