// size: 1500x2000
// out: comics/tests-vs-contracts/images/1-02-the-test-finds-it.png
// kit: tools/comic-kit.js
// kit: comics/tests-vs-contracts/kit.js
// Reader gets: a data test on the landed table fails before linh looks, but by then the bad rows are already in the warehouse.
cCaption('with a test, an knows at 6:00.\nbut the bad rows are already inside.',150,{size:64});
line(90,430,1410,430,{strokeWidth:3});
[[200,'fri 17:00','the rename'],[790,'mon 5:00','the load'],[1040,'6:00','the test'],[1290,'9:00','linh looks']].forEach(([x,t,n])=>{
  line(x,412,x,448,{strokeWidth:4});text(t,x,390,44);text(n,x,500,44);});
text('no load',500,390,38,'middle',GREY);text('at the weekend',500,500,38,'middle',GREY);
kWall(130,620,1180,360,{});
arrow([[142,1690],[190,1685],[262,1690]],{strokeWidth:4});
text('from the app',285,1703,42,'start');
text('raw_bookings',250,680,46,'start');
highlight(504,1056,132,142);
kTable(250,710,[['id',110,'end'],['amount_vnd',290,'end'],['price_vnd',280,'end']],
  [['46','6,600,000','NULL'],['47','2,400,000','NULL'],['48','2,800,000','NULL'],['49','NULL','3,600,000'],['50','NULL','8,400,000']],{size:44,rh:84});
kLens(572,1130,98,1060,1500);
lines(['the load kept the old column','and added a new one'],250,1370,40,54,'start',GREY);
const gy=1810,s=0.7;
kLeft(1230,gy,{s,pose:'point',mood:'unsure',look:1,to:[1060,1500]});text('an, analyst',1230,1870,44);
cBubble('found it. linh\u2019s table can wait until this is fixed.',1200,890,{to:[1228,gy-790*s-6],size:44,maxW:330});
text('a made-up rename',60,H-50,38,'start',GREY);
signature();
