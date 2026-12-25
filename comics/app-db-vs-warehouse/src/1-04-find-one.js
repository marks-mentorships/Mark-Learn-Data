// size: 1500x2000
// out: comics/app-db-vs-warehouse/images/1-04-find-one.png
// kit: tools/comic-kit.js
// Reader gets: to show one booking, the app database follows its index and reads only 4 pages, index included. The whole table has 147,800.
cCaption('jia opens booking 44.\nthe index knows the right page.',150,{maxW:1200});
frame(60,300,1380,170,'editor','from the app');
text('SELECT * FROM bookings WHERE id = 44',750,433,52);
// the index: a short list that points at pages
text('index',240,590,54);
rect(60,620,360,420,{strokeWidth:3.4});
[42,43,44,45,46].forEach((n,i)=>{const y=690+i*78;text('id '+n,95,y,48,'start');if(n!==44)line(235,y-16,300,y-16,{stroke:GREY,strokeWidth:2.4});});
// the wall of pages
text('the pages of the table',980,590,54);
const px=c=>530+c*76,py=r=>625+r*86;
highlight(px(0)-9,py(2)-7,76,85);
for(let r=0;r<5;r++)for(let c=0;c<12;c++){const x=px(c),y=py(r);rect(x,y,58,70,{strokeWidth:2.2,roughness:1});
  [18,34,50].forEach(d=>line(x+10,y+d,x+48,y+d,{strokeWidth:1.4,stroke:GREY,roughness:0.7}));}
arrow([[235,830],[370,826],[px(0)-14,py(2)+36]],{stroke:BLUE,strokeWidth:5});
text('4 pages read',W/2,1190,96);
text('index included. a table of 10 million bookings has 147,800.',W/2,1270,50);
const gy=1850,s=0.6,head=gy-790*s;
person(1230,gy,{s,look:-1,mood:'happy'});
cBubble('like the index at the back\nof a book. you do not\nread the whole book.',620,1590,{to:[1168,head+75],size:50,maxW:720});
cLabel('tuan',1230+65*s,gy-200*s);
text('measured on one laptop, 10 million made-up bookings',60,1940,38,'start',GREY);
signature();
