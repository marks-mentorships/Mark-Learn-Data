// size: 1500x2000
// out: comics/four-data-jobs/images/1-06-data-scientist.png
// kit: tools/comic-kit.js
// kit: comics/four-data-jobs/kit.js
// Reader gets: the data scientist makes one row per guest, learns from what guests did before, and predicts who will book again. A prediction is a guess with a number on it, and somebody has to check it later.
cCaption('huy takes the same clean table\nand asks what comes next.',140,{size:64});
text('1. learn from the past',60,350,52,'start');
fTable(60,480,[['guest',215],['bookings so far',330,'end'],['back by 30 april',355]],[['Marcus Koh',6,'yes'],['Trang Phan',4,'no'],['Ha Phan',4,'yes'],['...','...','...']],{size:41,rh:78,title:'one row per guest, on 1 march'});
text('9 of 11 guests with 4 or more came back: about 8 in 10.',60,935,42,'start');
lines(['a machine learning model: a rule learned from old rows.','this one is weak: guests with fewer came back as often.'],60,992,40,50,'start',GREY);
const gy=1270,s=0.68,head=gy-790*s;
person(1260,gy,{s,mood:'happy',look:-1});
cBubble('it is only\na guess. later\ni check it.',1205,470,{to:[1255,head-6],size:46,maxW:380});
text('huy, data scientist',1215,1330,46);
text('2. use it for a new guess',60,1140,52,'start');
highlight(432,1286,370,78);
rect(60,1195,900,245,{strokeWidth:3.2});
text('Jia Koh: 5 bookings so far. 44 is one of them.',85,1255,38,'start');
text('books again?',85,1343,50,'start');text('about 8 in 10',455,1343,56,'start');text('in the next two months',85,1410,42,'start',GREY);
// time line
line(60,1600,1440,1600,{strokeWidth:4});
[[200,'1 may'],[905,'6 june'],[1330,'30 june']].forEach(([x,t])=>{line(x,1575,x,1625,{strokeWidth:4});text(t,x,1685,48);});
arrow([[200,1448],[204,1505],[200,1562]],{strokeWidth:3});
text('Jia Koh books again',905,1545,46);fTick(1175,1530,1);
text('huy checks: 26 of 36 guests like this came back. about 7 in 10.',60,1778,44,'start');
fHands('a guess with a number');
signature();
