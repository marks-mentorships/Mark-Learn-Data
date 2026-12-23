// size: 1500x2000
// out: comics/streaming/images/1-06-reading-removes-nothing.png
// kit: tools/comic-kit.js
// Reader gets: reading a message does not remove it, so many readers can read the same log at their own speed.
cCaption('an reads the first messages. then reads them again. they are still there.',140,{size:62});
text('partition 0',100,370,46,'start');
[0,1,2,3,4,5,6,7,8,9].forEach(i=>{rect(100+i*130,400,130,120,{strokeWidth:3});text(String(i),165+i*130,570,40,'middle',GREY);});
[[8,'alerts'],[3,'revenue']].forEach(([i,n])=>{const x=165+i*130;arrow([[x,680],[x+3,635],[x,590]]);text(n,x,735,46);});
// a queue, crossed out
const box=(x,y)=>rect(x,y,80,80,{strokeWidth:2.6});
[0,1,3,4].forEach(i=>box(110+i*90,860));
rect(290,770,80,70,{strokeWidth:2.4});arrow([[380,800],[430,780],[470,790]],{strokeWidth:2.4});
line(100,780,550,960,{stroke:GREY,strokeWidth:4});line(550,780,100,960,{stroke:GREY,strokeWidth:4});
text('a queue',325,1010,46);
// a log, whole, with an eye
[0,1,2,3,4].forEach(i=>rect(860+i*100,860,100,80,{strokeWidth:2.6}));
curve([[1040,800],[1110,765],[1180,800]]);curve([[1040,800],[1110,835],[1180,800]]);ell(1110,800,34,34,{fill:INK,fillStyle:'solid'});
text('a log',1110,1010,46);
highlight(1188,1085,94,62);
text('high watermark before reading: 131.',140,1130,44,'start');text('after reading:',890,1130,44,'start');text('131.',1200,1130,44,'start');
const gy=1900,s=0.5,head=gy-790*s;
person(270,gy,{s,mood:'happy',look:1});person(1230,gy,{s,mood:'unsure',look:-1});
cLabel('an',225,gy-200,{side:'left'});cLabel('bao',1275,gy-200);
cBubble('if you read it, can i still read it?',1000,1285,{to:[1225,head],size:46,maxW:460});
cBubble('yes. reading moves me, not the message.',700,1645,{to:[310,head+40],size:44,maxW:520});
signature();
