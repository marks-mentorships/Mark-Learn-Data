// size: 1500x2000
// out: comics/ingestion/images/2-03-wait-longer.png
// kit: tools/comic-kit.js
// Reader gets: wait longer after each failure, up to a limit, and obey the server when it says how long.
cCaption('asking again at once only makes a busy server busier.',160);
const base=720,px=9;
[1,2,4,8,16,30,30].forEach((v,i)=>{const x=150+i*180;
  rect(x,base-v*px,110,v*px,{strokeWidth:3}); text(String(v),x+55,base+60,46);});
line(120,base,1360,base); text('seconds',W/2,base+125,44,'middle',GREY);
line(120,base-30*px,1360,base-30*px,{strokeLineDash:[22,18],roughness:0.6});
text('never longer than 30',1340,base-30*px-30,42,'end');
arrow([[200,680],[400,660],[620,600],[860,520]],{stroke:BLUE,strokeWidth:3.4});
highlight(128,980,308,66);
rect(100,870,580,210); text('429 Too Many Requests',135,943,42,'start'); text('Retry-After: 1',135,1028,44,'start');
line(690,975,760,975,{strokeWidth:2.4});
lines(['the server says when.','it wins over your own rule.'],790,955,42,60);
const gy=1890,s=0.45,head=gy-790*s;
person(210,gy,{s,mood:'happy',look:1});
person(1250,gy,{s,mood:'happy',look:-1});
cLabel('an',175,gy-150,{side:'left'}); cLabel('tuan',1285,gy-150,{size:40});
cBubble('double the wait each time. that\u2019s called backoff.',385,1270,{to:[220,head],size:44,maxW:440});
cBubble('after a few tries, stop and raise the error. loudly.',1100,1270,{to:[1245,head],size:44,maxW:440});
signature();
