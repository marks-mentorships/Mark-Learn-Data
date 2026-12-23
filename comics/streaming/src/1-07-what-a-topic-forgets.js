// size: 1500x2000
// out: comics/streaming/images/1-07-what-a-topic-forgets.png
// kit: tools/comic-kit.js
// Reader gets: a topic either deletes old messages after a time limit, or keeps at least the newest message for each key.
cCaption('a log cannot grow forever. you choose what it forgets.',130,{size:62});
text('delete: forget what is old',70,330,48,'start');
[0,1,2,3,4,5,6,7].forEach(i=>{const x=100+i*120;rect(x,360,120,100,{strokeWidth:3});text(String(i),x+60,505,38,'middle',GREY);
  if(i<3){line(x+15,372,x+105,448,{strokeWidth:4});line(x+105,372,x+15,448,{strokeWidth:4});}});
text('offsets do not start again at 0',100,570,40,'start',GREY);
const ty=frame(70,610,1360,170,'terminal');
text('$ ./rpk topic alter-config bookings --set retention.ms=1209600000',100,ty+65,38,'start');
highlight(95,808,170,62);
text('14 days.',100,855,44,'start');text('redpanda\u2019s default is 7',290,855,44,'start');
text('compact: keep the newest per key',70,970,48,'start');
text('topic prices',70,1025,40,'start',GREY);
[['2: 900000',0],['8: 1600000',1],['2: 950000',2]].forEach(([v,i])=>{const x=100+i*260;rect(x,1050,260,100,{strokeWidth:3});text(v,x+130,1115,40);text(String(i),x+130,1195,38,'middle',GREY);});
line(115,1062,345,1138,{strokeWidth:4});line(345,1062,115,1138,{strokeWidth:4});
lines(['key = listing,','value = price'],920,1085,38,50,'start',GREY);
lines(['it happens later,','in the background'],920,1200,38,48,'start',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(220,gy,{s,pose:'think',mood:'unsure',look:1});person(1260,gy,{s,mood:'neutral',look:-1});
cLabel('an',180,gy-200,{side:'left'});cLabel('tuan',1215,gy-200,{side:'left'});
cBubble('if my reader is broken for eight days, a week is too short.',660,1370,{to:[235,head],size:44,maxW:760});
cBubble('right. retention is your time to fix a bug.',760,1725,{to:[1215,head+20],size:44,maxW:420});
signature();
