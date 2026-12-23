// size: 1500x2000
// out: comics/streaming/images/4-08-batch-or-stream.png
// kit: tools/comic-kit.js
// Reader gets: stream only if a person or a program acts on the result within minutes, and otherwise a batch is cheaper and simpler.
cCaption('now everybody wants everything live. an asks one question.',140,{size:62});
highlight(150,358,1200,74);
rect(110,330,1280,130,{strokeWidth:4});text('does somebody act on it within minutes?',W/2,413,52);
line(750,500,750,1020,{strokeWidth:5});
text('no: batch',400,560,56);text('yes: stream',1100,560,56);
const list=(a,x)=>{let y=650;a.forEach(t=>{const ls=cWrap(t,680,40);ls.forEach((l,j)=>text(l,x,y+j*48,40));y+=ls.length*48+40;});};
list(['the dashboard linh reads at 8:00','the monthly finance report','two years of old bookings, loaded once','hoa\u2019s monday meeting'],400);
list(['tell the host when a guest cancels today','stop a stolen card before the booking is confirmed'],1100);
text('a stream runs day and night, and someone has to wake up when it stops',W/2,1085,38,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(170,gy,{s,look:1});person(700,gy,{s,pose:'wave',mood:'happy',look:1});person(1200,gy,{s,look:-1});
cLabel('linh',200,1700);cLabel('an',735,1700);cLabel('hoa',1232,1700);
cBubble('i need it real time!',1270,1230,{to:[1215,head],size:44,maxW:300});
cBubble('when do you look at it?',440,1290,{to:[690,head],size:44,maxW:360});
cBubble('every monday.',930,1390,{to:[1150,head+20],size:44,maxW:400});
signature();
