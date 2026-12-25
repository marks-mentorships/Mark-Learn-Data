// size: 1500x2000
// out: comics/vm-container-serverless/images/1-08-the-catch.png
// kit: tools/comic-kit.js
// kit: comics/vm-container-serverless/kit.js
// Reader gets: a function may start slowly after a pause (cold start), it has a time limit, and you cannot count on anything it leaves behind (stateless).
cCaption('a hotel is easy, but it has rules.',150,{size:62,maxW:1300});
line(700,235,750,205,{strokeWidth:3});line(750,205,800,235,{strokeWidth:3});
rect(60,240,1380,1010,{strokeWidth:4.5});
highlight(540,285,420,84);text('hotel rules',W/2,348,72);
const R=[390,660,930],T=(y,a,b)=>{text(a,380,y+80,56,'start');lines(b,380,y+145,44,58,'start');};
T(R[0],'after a pause, the start is slower',['the room must be made ready first.','this is called a cold start.']);
T(R[1],'there is a time limit',['a job that needs longer is stopped','in the middle of its work.']);
T(R[2],'leave nothing in the room',['it may be gone tomorrow.','keep it outside, in a database:','then your code is stateless.']);
[R[1],R[2]].forEach(y=>line(100,y+5,1400,y+5,{strokeWidth:1.8,stroke:GREY}));
// hourglass
let y=R[0]+45;line(150,y,290,y,{strokeWidth:5});line(150,y+190,290,y+190,{strokeWidth:5});
curve([[165,y],[170,y+60],[214,y+95],[170,y+130],[165,y+190]],{strokeWidth:3.4});curve([[275,y],[270,y+60],[226,y+95],[270,y+130],[275,y+190]],{strokeWidth:3.4});
[0,1,2,3].forEach(i=>line(180+i*9,y+180-i*9,260-i*9,y+180-i*9,{strokeWidth:4}));line(220,y+95,220,y+145,{strokeWidth:2.4});
// clock with a stop
y=R[1]+145;ell(220,y,180,180,{strokeWidth:4});line(220,y,220,y-66,{strokeWidth:5});line(220,y,268,y+30,{strokeWidth:5});
// the note and the database
y=R[2]+60;rect(110,y,225,150,{strokeWidth:3});lines(['counted to','2020-01-15'],222,y+62,38,52,'middle');
cyl(1160,R[2]+45,235,215,{strokeWidth:3.4,curveFitting:1,roughness:0.7});text('2020-01-15',1278,R[2]+180,38);
text('limits change. look them up before you build.',W/2,1315,44,'middle',GREY);
const gy=1890,s=0.52,head=gy-790*s;
person(190,gy,{s,mood:'unsure',look:1});person(1300,gy,{s,look:-1,mood:'happy'});cLabel('linh',235,gy-110);cLabel('tuan',1250,gy-15,{side:'left'});
cBubble('is a slow start bad?',650,1440,{to:[238,head+60],size:50,maxW:620});
cBubble('not for a night job.\nfor a person who waits\nat a screen, maybe.',770,1730,{to:[1250,head+76],size:48,maxW:620});
signature();
