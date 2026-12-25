// size: 1500x2000
// out: comics/sql-vs-nosql/images/1-01-one-screen.png
// kit: tools/comic-kit.js
// kit: comics/sql-vs-nosql/kit.js
// Reader gets: one booking on one screen: guest, home, city, price, payment and review. should the app keep it in one piece, or split it into tables?
cCaption('linh wants one screen for each booking.\nhow do we keep the data?',140,{size:62,maxW:1400});
rect(60,320,620,1010,{strokeWidth:4.5});line(60,415,680,415,{strokeWidth:2.6});ell(370,1290,46,46,{strokeWidth:2.6});line(60,1248,680,1248,{strokeWidth:2.6});
highlight(230,334,280,66);
text('booking 44',370,385,48);
text('Lake View Studio',100,500,58,'start');
text('entire home, Hanoi',100,562,44,'start');
line(100,605,640,605,{strokeWidth:1.6,stroke:GREY});
[['guest','Jia Koh'],['check-in','2020-01-14'],['nights','1'],['price','1,500,000 VND'],['payment','in full']].forEach(([a,b],i)=>{
  text(a,100,680+i*82,44,'start',GREY);text(b,300,680+i*82,44,'start');});
line(100,1050,640,1050,{strokeWidth:1.6,stroke:GREY});
text('review',100,1105,44,'start',GREY);
[0,1,2,3,4].forEach(i=>star(135+i*78,1160,31));
const gy=1850,s=0.55,head=gy-790*s;
person(215,gy,{s,mood:'happy',look:1});
person(800,gy,{s,mood:'happy',look:-1});
person(1340,gy,{s,mood:'neutral',look:-1});
cBubble('split it.\none table for each\nkind of thing.',1140,590,{to:[1360,head-6],size:50,maxW:520});
cBubble('keep it whole.\none screen,\none sheet.',950,1110,{to:[815,head-6],size:48,maxW:420});
text('linh, founder',215,1915,44);text('tuan, engineer',800,1915,44);cLabel('an, analyst',1340-65*s,gy-230*s,{side:'left'});
signature();
