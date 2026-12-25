// size: 1500x2000
// out: comics/correlation-vs-causation/images/1-04-take-it-away.png
// kit: tools/comic-kit.js
// kit: comics/correlation-vs-causation/kit.js
// Reader gets: compare homes with the same number of bookings, and the link between tickets and money is almost gone. This is called controlling for a variable.
cCaption('now hold that hand still.\ntwo homes, 21 bookings each.',150,{size:64,maxW:1300});
[[400,'Market Corner',2,'55.0'],[1100,'Balcony Room',8,'49.9']].forEach(([x,n,t,m])=>{
  ccHouse(x,630,320);text('21',x,545,96);text('bookings',x,598,44);text(n,x,692,52);
  for(let i=0;i<t;i++)ccTicket(x-210+(i%4)*140+(t<4?140:0),775+Math.floor(i/4)*95);
  text(t+' tickets',x,965,54);});
text('=',750,570,130);
highlight(178,1000,444,88);
text('55.0 million VND',400,1062,54);text('49.9 million VND',1100,1062,54);
line(100,1150,1400,1150,{strokeWidth:2.6});
text('all 24 homes: do tickets and money move together?',750,1215,46);
text('r = 0.39',400,1295,64);text('r = -0.08',1100,1295,64);text('homes as they are',400,1352,42,'middle',GREY);text('as if bookings were equal',1100,1352,42,'middle',GREY);
arrow([[620,1275],[740,1270],[870,1275]],{strokeWidth:4});
const gy=1860,s=0.56,head=gy-790*s;
person(210,gy,{s,look:1,mood:'happy'});person(1250,gy,{s,look:-1,mood:'neutral'});
cBubble('close to 0. most of\nthe link was bookings.',665,1508,{to:[250,head+30],size:44,maxW:560});
cBubble('so we do not need\nmore complaints.',840,1778,{to:[1195,head+80],size:44,maxW:560});
cLabel('an',255,gy-70);cLabel('bao',1292,gy-90);
signature();
