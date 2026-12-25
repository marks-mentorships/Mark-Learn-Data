// size: 1500x2000
// out: comics/star-vs-one-big-table/images/1-04-is-it-huge.png
// kit: tools/comic-kit.js
// kit: comics/star-vs-one-big-table/kit.js
// Reader gets: the big table is 2.7 times bigger. A column store packs words that repeat, such as city and room type, to almost nothing (compression). Names and emails rarely repeat, and they are nine tenths of the extra size.
cCaption('tuan worries about all those copies.\nis the big table huge?',150,{size:62});
const K=3.2,x0=100;
text('star',x0,400,56,'start');rect(x0,430,146*K,120,{strokeWidth:3.2});line(x0+130*K,430,x0+130*K,550,{strokeWidth:2.4});
text('the bookings',x0+65*K,505,46);text('146 MB',x0+146*K,400,70,'end');
text('home, guest and day, each one once',x0+146*K+100,505,42,'start',GREY);line(x0+146*K+85,492,x0+138*K,492,{stroke:GREY,strokeWidth:2.6});
text('one big table',x0,680,56,'start');text('398 MB',x0+398*K,680,70,'end');text('2.7 times as big',x0+230*K,680,46);
highlight(x0+158*K,712,240*K,116);
rect(x0,710,398*K,120,{strokeWidth:3.2});[130,158].forEach(v=>line(x0+v*K,710,x0+v*K,830,{strokeWidth:2.4}));
text('the bookings',x0+65*K,785,46);text('names and emails',x0+278*K,787,54);
// what is in the two new parts
line(x0+130*K,834,110,930,{strokeWidth:1.8,stroke:GREY});line(x0+158*K,834,700,930,{strokeWidth:1.8,stroke:GREY});line(x0+158*K+12,834,790,930,{strokeWidth:1.8,stroke:GREY});line(x0+398*K,834,1390,930,{strokeWidth:1.8,stroke:GREY});
rect(110,930,590,330,{strokeWidth:3});rect(790,930,600,330,{strokeWidth:3});
text('words that repeat',405,990,48);text('Hanoi, Hanoi, Da Nang',405,1065,44,'middle',GREY);text('entire home, entire home',405,1120,44,'middle',GREY);
text('546 MB of text, packed',405,1185,44);text('into about 28 MB',405,1238,44);
text('many different words',1090,990,48);text('Quiet Attic, Marcus Koh',1090,1065,44,'middle',GREY);text('user48@example.com',1090,1120,44,'middle',GREY);
text('567 MB of text, packed',1090,1185,44);text('into about 241 MB',1090,1238,44);
lines(['measured on one laptop, 10 million made-up bookings.','every home and every guest got a name of its own.'],W/2,1325,40,52,'middle',GREY);
const gy=1850,s=0.55,head=gy-790*s;
person(230,gy,{s,mood:'neutral',look:1});text('tuan, engineer',230,1912,44);
cBubble('our database is a column store:\nit packs each column on its own.\ncities take almost no space.\nnames take a lot.',880,1620,{to:[285,head+45],size:46,maxW:820});
signature();
