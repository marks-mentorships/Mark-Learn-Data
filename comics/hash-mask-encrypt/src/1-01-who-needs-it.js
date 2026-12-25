// size: 1500x2000
// out: comics/hash-mask-encrypt/images/1-01-who-needs-it.png
// kit: tools/comic-kit.js
// kit: comics/hash-mask-encrypt/kit.js
// Reader gets: a phone number is personal data. Before you load it, ask what each person needs: the real number to call, a count of the guests, or a match between two lists.
cCaption('what if we load the phone numbers of our\nguests into our database? three people ask.',130,{size:60,maxW:1400});
hmCard(W/2,355,470);text('tam, a guest',480,370,44,'end');text('a made-up number',1020,370,40,'start',GREY);
text('personal data: it leads to one person. not everybody should see it.',W/2,486,42);
[957,1417].forEach(y=>line(60,y,1440,y,{strokeWidth:1.8,stroke:GREY,roughness:0.8}));
const s=0.42;
const lane=(g,name,mood,say)=>{person(195,g,{s,look:1,mood});text(name,195,g+52,42);cBubble(say,540,g-200,{to:[243,g-275],size:44,maxW:380});};
lane(870,'quang, host','neutral','tam comes on\n19 july.\ni must call.');
lane(1325,'hoa, marketing','neutral','how many guests booked with us?');
lane(1785,'an, analyst','neutral','which callers are our guests?');
// quang: a phone
rect(980,535,320,370,{strokeWidth:3.4});line(1090,560,1190,560,{strokeWidth:4});text('calling',1140,650,44,'middle',GREY);text('0123 456 789',1140,728,40);
ell(1140,835,76,76,{strokeWidth:3.2});line(1122,817,1158,853,{strokeWidth:4});line(1158,817,1122,853,{strokeWidth:4});
// hoa: a report with no number yet
frame(900,1010,480,330,'editor','report');text('guests with a booking',1140,1145,42);text('?',1140,1285,130);
// an: two lists
text('call list',830,1510,42,'start');rect(820,1530,285,170,{strokeWidth:3});line(820,1600,1105,1600,{strokeWidth:2.4});text('phone',840,1580,40,'start',GREY);text('0123 456 789',840,1665,38,'start');
text('users',1160,1510,42,'start');rect(1150,1530,285,170,{strokeWidth:3});line(1150,1600,1435,1600,{strokeWidth:2.4});text('phone',1170,1580,40,'start',GREY);text('0123 456 789',1170,1665,38,'start');
curve([[962,1715],[1050,1775],[1220,1775],[1292,1715]],{strokeWidth:3,stroke:BLUE});text('?',1130,1835,56);
signature();
