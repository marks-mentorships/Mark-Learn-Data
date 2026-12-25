// size: 1500x2000
// out: comics/tests-vs-contracts/images/1-04-what-a-test-cannot-do.png
// kit: tools/comic-kit.js
// kit: comics/tests-vs-contracts/kit.js
// Reader gets: a test runs after the change, so it cannot warn the producer, the team that sends the data.
cCaption('the test told an.\nnobody told tuan.',150,{size:68});
kWall(720,560,1190,560,{leaf:80});
text('the app',360,430,54);text('the warehouse',1120,430,54);
rect(90,470,540,190);text('friday 17:00',360,540,46);text('the rename',360,610,50);
rect(850,470,540,190);text('monday 6:00',1120,540,46);text('the test fails',1120,610,50);
highlight(642,318,216,74);text('61 hours',750,372,46);
curve([[520,456],[545,385],[628,354]],{strokeWidth:3.4});arrow([[872,354],[900,385],[908,458]],{strokeWidth:3.4});
const gy=1700,s=0.72,head=gy-790*s;
person(250,gy,{s,mood:'unsure',look:1});person(1240,gy,{s,mood:'unsure',look:-1});
cBubble('i did not know that somebody uses this name.',350,850,{to:[256,head-6],size:46,maxW:400});
cBubble('i did not know that it would change.',1120,850,{to:[1234,head-6],size:46,maxW:400});
cLabel('tuan',250+72*s,gy-200*s);cLabel('an',1240+72*s,gy-200*s);
text('now tuan must',360,1815,44);text('change the app again',360,1870,44);
text('and an must repair',1040,1815,44);text('bookings 49 and 50',1040,1870,44);
text('a made-up rename',60,H-50,38,'start',GREY);
signature();
