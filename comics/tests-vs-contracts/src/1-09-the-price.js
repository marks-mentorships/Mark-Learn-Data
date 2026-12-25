// size: 1500x2000
// out: comics/tests-vs-contracts/images/1-09-the-price.png
// kit: tools/comic-kit.js
// kit: comics/tests-vs-contracts/kit.js
// Reader gets: a contract costs a talk and slower changes (first add the new column, later remove the old one: a parallel change), so two people in one room may not need one.
cCaption('a contract has a price.\none step becomes four.',130,{size:66});
highlight(778,666,234,64);
[['ask an','',['amount_vnd'],'amount_vnd'],['add the','new column',['amount_vnd','price_vnd'],'amount_vnd'],
 ['an moves','over',['amount_vnd','price_vnd'],'price_vnd'],['remove the','old column',['price_vnd'],'price_vnd']].forEach(([a,b,app,reads],i)=>{
  const x=60+i*352,w=324;rect(x,290,w,460,{strokeWidth:3});
  ell(x+48,345,60,60,{strokeWidth:2.6});text(String(i+1),x+48,359,40);
  text(a,x+88,358,40,'start');if(b)text(b,x+88,408,40,'start');
  text('in the app',x+28,480,38,'start',GREY);lines(app,x+28,532,44,54);
  text('an reads',x+28,658,38,'start',GREY);text(reads,x+28,712,44,'start');});
text('steps 2 to 4 are called a parallel change',W/2,820,42,'middle',GREY);
rect(90,880,1320,940,{strokeWidth:3.4});
text('two people in one room may not need a contract.',W/2,960,50);
const gy=1770,s=0.55,head=gy-790*s;
// a desk between them
line(610,1590,890,1590,{strokeWidth:4});line(640,1590,630,gy);line(860,1590,870,gy);
rect(695,1470,130,90,{strokeWidth:3});line(670,1582,850,1582,{strokeWidth:4});line(760,1560,760,1580);
person(380,gy,{s,mood:'happy',look:1});person(1120,gy,{s,mood:'happy',look:-1});
cLabel('tuan',330,gy-120,{side:'left'});cLabel('an',1170,gy-120);
cBubble('i want to rename a column. ok?',415,1125,{to:[384,head-6],size:46,maxW:400});
cBubble('ok, i change my query now.',1085,1125,{to:[1116,head-6],size:46,maxW:400});
text('a made-up rename',60,H-50,38,'start',GREY);
signature();
