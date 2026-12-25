// size: 1500x2000
// out: comics/acid-vs-eventual/images/1-06-copies-for-readers.png
// kit: tools/comic-kit.js
// kit: comics/acid-vs-eventual/kit.js
// Reader gets: one database gets busy with readers, so tuan adds read replicas: copies that only answer readers. each change still goes to the main database.
cCaption('many people look, few people book.\nso tuan adds copies that only answer.',130,{size:62,maxW:1300});
// main database
cyl(330,290,840,540,{strokeWidth:3.8});text('main database',750,545,54);strip(390,575,180,150,'free',{day:56,size:44});
person(150,760,{s:0.5,look:1,mood:'happy'});text('tam books',165,825,46);arrow([[205,600],[260,590],[318,600]]);
// copies
[[60,'copy 1'],[790,'copy 2']].forEach(([x,n])=>{cyl(x,1010,650,450,{strokeWidth:3.4});text(n,x+325,1210,50);strip(x+13,1248,156,128,'free',{day:48,size:38});});
arrow([[600,840],[540,920],[440,995]]);arrow([[900,840],[960,920],[1060,995]]);
text('each change',750,920,46);text('goes down',750,975,46);
// the crowd: people who only look
[130,300,470,640,860,1030,1200,1370].forEach((x,i)=>person(x,1780,{s:0.3,look:i%2?1:-1,mood:'happy'}));
[215,555,945,1285].forEach(x=>arrow([[x,1545],[x+4,1508],[x,1472]]));
highlight(938,1812,296,64);
text('these people only look. a copy is a read replica.',W/2-60,1860,48);
text('a made-up day, not real counts',560,1935,40,'middle',GREY);
signature();
