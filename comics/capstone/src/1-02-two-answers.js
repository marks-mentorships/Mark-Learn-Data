// size: 1500x2000
// out: comics/capstone/images/1-02-two-answers.png
// kit: tools/comic-kit.js
// Reader gets: the same bookings give two revenue numbers, because marketing counts paid ones and sales also counts pending ones.
cCaption('linh asks for the quarter\u2019s revenue. she gets two answers.',150,{size:64,maxW:1150});
text('status',80,420,46,'start',GREY);text('marketing',1020,420,46,'end',GREY);text('sales',1400,420,46,'end',GREY);
line(70,445,1420,445);
highlight(1110,576,310,68);
text('paid',80,520,46,'start');text('1,200,000.00',1020,520,46,'end');text('1,200,000.00',1400,520,46,'end');
text('pending (not paid yet)',80,625,46,'start');line(900,610,960,610,{strokeWidth:3});text('150,000.00',1400,625,46,'end');
line(70,680,1420,680);
text('total',80,775,56,'start');text('1.20M',1020,775,56,'end');text('1.35M',1400,775,56,'end');
text('january to march 2020. no tool shows an error.',W/2,875,42,'middle',GREY);
const gy=1800,s=0.65,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});person(750,gy,{s,mood:'unsure'});person(1270,gy,{s,mood:'happy',look:-1});
text('hoa',230,gy+85,52);text('linh',750,gy+85,52);text('bao',1270,gy+85,52);
cBubble('1.20M.',240,1090,{to:[232,head],size:52});
cBubble('which one can i show the bank?',750,1040,{to:[752,head],size:48,maxW:420});
cBubble('1.35M.',1260,1090,{to:[1268,head],size:52});
signature();
