// size: 1500x2000
// out: comics/correlation-vs-causation/images/1-03-the-third-thing.png
// kit: tools/comic-kit.js
// kit: comics/correlation-vs-causation/kit.js
// Reader gets: a third thing can move both numbers. More bookings bring more money and also more tickets. Its name is a confounder.
cCaption('one hand pulls both strings:\nthe number of bookings.',150,{size:64,maxW:1300});
highlight(590,322,320,84);text('bookings',750,385,72);
text('the third thing:',930,362,42,'start',GREY);text('a confounder',930,414,42,'start',GREY);
ccHand(750,650,1);
ccString([[728,650],[570,800],[400,930]]);
ccString([[772,650],[930,800],[1100,930]]);
ccTag('tickets',400,930,360,130,68);ccTag('money',1100,930,360,130,68);
text('r = 0.64',430,770,48,'end');text('r = 0.68',1070,770,48,'start');
text('24 homes',110,1195,42,'start',GREY);text('tickets per home',900,1195,42,'end',GREY);text('money per home',1390,1195,42,'end',GREY);
line(100,1220,1400,1220,{strokeWidth:2.6});
[['12 with 16 to 36 bookings','4.3','63 million VND'],['12 with 0 to 15 bookings','1.5','20 million VND']].forEach(([a,b,c],i)=>{const y=1290+i*80;
  text(a,110,y,46,'start');text(b,900,y,50,'end');text(c,1390,y,50,'end');});
const gy=1900,s=0.58,head=gy-790*s;
person(260,gy,{s,look:1,mood:'happy'});cLabel('an',310,gy-90);
cBubble('more guests bring more money. and more of them need help.',850,1620,{to:[305,head+34],size:50,maxW:680});
signature();
