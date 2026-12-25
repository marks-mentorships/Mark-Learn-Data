// size: 1500x2000
// out: comics/csv-vs-parquet/images/1-05-say-it-once.png
// kit: tools/comic-kit.js
// Reader gets: with dictionary encoding a column chunk stores each city name once, in a short list, and then only a small code per row.
cCaption('one reason it is small: a drawer says each city only once.',150,{size:64,maxW:1200});
const C=['Hanoi','Da Nang','Hoi An','Ho Chi Minh City','Da Lat','Singapore'],K=[4,0,0,0,0,3,2,0];
// CSV side: every name written out
text('in a CSV',245,370,56);
rect(60,400,375,720,{strokeWidth:3.6});
K.forEach((k,i)=>text(C[k],90,470+i*76,42,'start'));text('and so on',90,1078,42,'start',GREY);
arrow([[448,760],[495,752],[542,760]],{strokeWidth:4});
// the open drawer
text('the city_name drawer',1000,370,56);
rect(560,400,880,720,{strokeWidth:5});
text('the dictionary: a list of names',600,475,44,'start');
C.forEach((n,i)=>{const x=i<3?610:950,y=550+(i%3)*72;ell(x+20,y-14,54,54,{strokeWidth:2.6});text(String(i),x+20,y+1,42);text(n,x+66,y,44,'start');});
line(560,745,1440,745,{strokeWidth:2.8});
text('then one code per booking',600,815,44,'start');
highlight(598,850,700,92);
K.forEach((k,i)=>{rect(605+i*86,855,80,82,{strokeWidth:2.6});text(String(k),645+i*86,915,56);});text('. . .',1318,915,56,'start');
text('six names fit in 3 bits a code',1000,1010,46);
ell(1000,1075,60,36,{strokeWidth:3});
text('82 MB',247,1230,84);text('3.8 MB',1000,1230,84);
text('all city names, ten million bookings',W/2,1310,46);
text('measured on one laptop, 10 million made-up bookings',W/2,1370,40,'middle',GREY);
const gy=1880,s=0.55,head=gy-790*s;
person(1290,gy,{s,look:-1,mood:'happy'});
cBubble('every row group has\nits own list. but ids never\nrepeat. no list helps there.',640,1640,{to:[1240,head+75],size:48,maxW:900});
cLabel('tuan',1240,gy-150*s,{side:'left'});
signature();
