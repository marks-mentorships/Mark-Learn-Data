// size: 1500x2000
// out: comics/sql/images/1-09-the-missing-eight.png
// kit: tools/comic-kit.js
// Reader gets: NULL means unknown, a test on an unknown value is not true, and WHERE drops the row without a word.
cCaption('an finds the wrong number. eight users never told us their city.',130,{size:60,maxW:1200});
rect(450,270,600,90,{strokeWidth:3});text("home_city <> 'Hanoi'",750,330,44);
arrow([[520,365],[350,400],[260,455]]);arrow([[750,365],[752,410],[750,455]]);arrow([[980,365],[1150,400],[1240,455]]);
highlight(1200,580,90,104);
[[260,'true: kept','24','Farid Hassan,','Ho Chi Minh City'],[750,'false: dropped','8','Emma Wilson,','Hanoi'],[1245,'unknown: dropped too','8','Ben Carter,','NULL']].forEach(([x,h,n,a,b])=>{
  text(h,x,515,42);
  line(x-220,545,x-175,870,{strokeWidth:3});line(x-175,870,x+175,870,{strokeWidth:3});line(x+175,870,x+220,545,{strokeWidth:3});
  text(n,x,665,96);text(a,x,760,38);text(b,x,812,38,'middle',b=='NULL'?GREY:INK);});
text("WHERE home_city <> 'Hanoi' OR home_city IS NULL",80,980,40,'start');
arrow([[1070,968],[1120,966],[1185,968]]);
text('32',1300,995,80);
ell(1300,968,180,130,{stroke:BLUE,strokeWidth:4});
text("= NULL never matches. write IS NULL",80,1090,38,'start',GREY);
text("COALESCE(home_city, 'unknown') shows a word instead of NULL",80,1150,38,'start',GREY);
const gy=1890,s=0.48,head=gy-790*s;
person(130,gy,{s,mood:'happy',look:1});
person(1370,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('linh',165,gy-220*s);
cLabel('an',1335,gy-220*s,{side:'left'});
cBubble('24 plus 8 is 32. that\u2019s my number!',455,1350,{to:[160,head],size:44,maxW:380});
cBubble('eight were unknown. the filter dropped them silently.',1020,1350,{to:[1345,head],size:44,maxW:440});
signature();
