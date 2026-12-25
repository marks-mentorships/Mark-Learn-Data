// size: 1500x2000
// out: comics/scd-vs-snapshots/images/1-07-at-ten-million.png
// kit: tools/comic-kit.js
// Reader gets: with 24 homes nobody cares, but a daily snapshot of ten million guests is 3.65 billion rows a year.
cCaption('for 24 homes nobody cares. what if it is ten million guests?',140,{size:64,maxW:1200});
// one line is one nightly copy: 365 lines, 3.2px each
for(let i=0;i<365;i++){const j=((i*37)%11)-5;line(120+j,330+i*3.2,520+j,330+i*3.2,{strokeWidth:1.3,roughness:0.5,stroke:'#444'});}
text('a copy a day, for one year',320,1560,42);text('one line = ten million rows',320,1612,38,'middle',GREY);
text('10,000,000',1380,420,68,'end');text('guests',1380,470,40,'end',GREY);
text('x 365',1380,560,68,'end');text('nights',1380,610,40,'end',GREY);
line(700,645,1400,645,{strokeWidth:4});
highlight(790,672,606,92);text('3,650,000,000',1380,745,84,'end');text('rows a year',1380,805,44,'end',GREY);
line(680,960,1080,960,{strokeWidth:3});line(1100,960,1155,960,{strokeWidth:3});
text('type 2',680,915,52,'start');
text('10,000,000',880,1022,46);text('one row more',1175,950,40,'start');text('per change',1175,1000,40,'start');
const gy=1880,s=0.52,head=gy-790*s;
person(720,gy,{s,mood:'unsure',look:1});person(1320,gy,{s,mood:'happy',look:-1});
cBubble('and how many guests really change?',890,1215,{to:[735,head-6],size:46,maxW:420});
cBubble('usually few. type 2 writes only those.',1010,1590,{to:[1285,head+20],size:44,maxW:310});
cLabel('linh',675,1770,{side:'left'});text('tuan',1375,1770,44,'start');
signature();
