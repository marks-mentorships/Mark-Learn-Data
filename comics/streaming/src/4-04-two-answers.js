// size: 1500x2000
// out: comics/streaming/images/4-04-two-answers.png
// kit: tools/comic-kit.js
// Reader gets: counting by arrival time gives a different answer than counting by event time, and event time is the one that says when things happened.
cCaption('hoa asks how busy each half hour was. the two clocks do not agree.',140,{size:62});
const g0=svg.childNodes.length;
text('events per 30 minutes (utc)',W/2,360,50);
highlight(618,412,344,498);
rect(200,400,1100,520,{strokeWidth:3});line(200,500,1300,500,{strokeWidth:2.6});
[600,980].forEach(x=>line(x,400,x,920,{strokeWidth:1.8,stroke:GREY}));
[['window','happened','received'],['09:00','73','72'],['09:30','91','90'],['10:00','96','94'],['10:30','95','96'],['11:00','18','21']]
 .forEach((r,i)=>r.forEach((v,j)=>text(v,[400,790,1140][j],468+i*(i?82:0)+(i?6:0),i?52:46,'middle',i?INK:GREY)));
text('received: late events slid into a later window',W/2,990,42);
text('happened: the same answer every time',W/2,1048,42);
text('373 different events in each column',W/2,1130,38,'middle',GREY);
text('received_at was written down once. a program\u2019s own clock',W/2,1180,38,'middle',GREY);
text('gives new numbers on every run',W/2,1228,38,'middle',GREY);
const gm=document.createElementNS(svg.namespaceURI,'g');gm.setAttribute('transform','translate(0 -60)');[...svg.childNodes].slice(g0).forEach(n=>gm.appendChild(n));svg.appendChild(gm);
const gy=1900,s=0.5,head=gy-790*s;
person(300,gy,{s,mood:'unsure',look:1});person(1150,gy,{s,mood:'happy',look:-1});
cLabel('hoa',265,1700,{side:'left'});cLabel('an',1190,1700);
cBubble('73 or 72?',300,1305,{to:[305,head],size:48,maxW:380});
cBubble('73. count by when it happened, not when we heard.',960,1305,{to:[1145,head],size:44,maxW:700});
signature();
