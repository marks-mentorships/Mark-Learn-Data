// size: 1500x2000
// out: comics/streaming/images/4-10-the-whole-pipeline.png
// kit: tools/comic-kit.js
// Reader gets: a pipeline survives a crash at any point if it handles bad messages, writes rows and windows together, and moves the bookmark last.
cCaption('an puts all the parts in one line. then tuan pulls the plug, in every gap.',130,{size:60});
const bolt=(x,y)=>[[x+18,y,x-14,y+42],[x-14,y+42,x+14,y+38],[x+14,y+38,x-18,y+84]].forEach(p=>line(...p,{strokeWidth:5,roughness:0.6}));
text('topic rehearsal',250,335,44);
[0,1,2].forEach(p=>{for(let i=0;i<6;i++)rect(100+i*50,360+p*55,42,42,{strokeWidth:2.2,roughness:0.8});});
text('3 partitions',250,565,38,'middle',GREY);
text('395 messages:',250,615,40);text('392 and 3 broken ones',250,663,40);
arrow([[420,440],[520,440],[610,440]]);bolt(515,330);text('read again,',515,495,38,'middle',GREY);text('harmless',515,540,38,'middle',GREY);
rect(625,385,250,110,{strokeWidth:3.4});text('1 decode',750,455,48);
arrow([[885,440],[960,440],[1040,440]]);
curve([[1050,400],[1070,480],[1330,480],[1350,400]],{strokeWidth:4});text('rehearsal.dlq',1200,455,40);
text('bad ones: send and',1200,545,38);text('flush, before step 2',1200,590,38);
arrow([[750,505],[700,640],[520,732]]);bolt(775,580);text('read again, harmless',820,660,38,'start',GREY);
rect(80,740,640,170,{strokeWidth:3.4});text('2 one transaction:',400,810,48);text('events + windows',400,870,48);
arrow([[725,825],[760,825],[800,825]]);cyl(810,745,150,170);
highlight(1040,770,400,130);
rect(1040,760,400,150,{strokeWidth:3.4});text('3 move the',1240,825,46);text('bookmark, last',1240,882,46);
arrow([[965,825],[1000,825],[1035,825]]);bolt(1000,695);text('read again, harmless',1000,965,38,'middle',GREY);
rect(120,1000,1260,100,{strokeWidth:4});text('373 events. the 3 broken ones in the tray. nothing lost',W/2,1065,42);
text('what an watches',W/2,1165,46);
['lag','messages in the dlq','the newest event in the table: 11:18:36 utc'].forEach((s,i)=>text(s,W/2,1218+i*48,40));
text('after a crash the tray may hold a message twice. that is fine',W/2,1375,38,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(130,gy,{s,mood:'happy',look:1});person(1360,gy,{s,mood:'happy',look:-1});
const hx=130+44*s,hy=gy-318*s;
rect(hx-4,hy-8,44,34,{fill:'#fff',fillStyle:'solid'});line(hx+40,hy,hx+62,hy,{strokeWidth:4});line(hx+40,hy+18,hx+62,hy+18,{strokeWidth:4});
curve([[hx+10,hy+28],[hx+40,hy+90],[hx+130,hy+120],[hx+200,hy+150]],{strokeWidth:3});
text('tuan',130,1960,44);cLabel('an',1330,1880,{side:'left'});
cBubble('bad, late, twice, or dead in the middle. it survives.',600,1555,{to:[180,head+90],size:44,maxW:480});
cBubble('and i can see when it stops.',1010,1775,{to:[1310,head+100],size:44,maxW:340});
signature();
