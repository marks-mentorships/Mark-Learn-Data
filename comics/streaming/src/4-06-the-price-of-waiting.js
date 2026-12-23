// size: 1500x2000
// out: comics/streaming/images/4-06-the-price-of-waiting.png
// kit: tools/comic-kit.js
// Reader gets: the longer you wait for late events, the more complete and the slower the answer, and you must choose.
cCaption('wait longer and miss less. wait longer and know later.',140,{size:62});
const g0=svg.childNodes.length;
line(750,400,750,640,{strokeWidth:5});line(650,645,850,645,{strokeWidth:5});ell(750,400,26,26,{fill:INK,fillStyle:'solid'});
line(380,370,1120,430,{strokeWidth:5});
[[380,370,'fast'],[1120,430,'complete']].forEach(([x,y,n])=>{line(x,y,x-110,y+150,{strokeWidth:2.4});line(x,y,x+110,y+150,{strokeWidth:2.4});
  curve([[x-140,y+150],[x-70,y+190],[x,y+200],[x+70,y+190],[x+140,y+150]]);line(x-140,y+150,x+140,y+150);text(n,x,y+270,52);});
text('373 events, 15-minute windows',80,745,40,'start',GREY);
[['wait 0 minutes: 20 events too late',20],['wait 5 minutes: 10 too late',10],['wait 30 minutes: 0 too late',0]].forEach(([s,n],i)=>{
  const y=805+i*68;text(s,80,y,42,'start');for(let k=0;k<n;k++)rect(815+k*30,y-30,22,32,{strokeWidth:2,roughness:0.6,fill:INK,fillStyle:'hachure'});});
text('what to do with a late event',W/2,1030,46);
highlight(1005,1095,410,70);
[['drop it, and count it',290],['put it aside',750],['correct the window',1210]].forEach(([s,x])=>{rect(x-210,1060,420,140,{strokeWidth:3});text(s,x,1143,40);});
const gm=document.createElementNS(svg.namespaceURI,'g');gm.setAttribute('transform','translate(0 -100)');[...svg.childNodes].slice(g0).forEach(n=>gm.appendChild(n));svg.appendChild(gm);
const gy=1890,s=0.5,head=gy-790*s;
person(300,gy,{s,mood:'unsure',look:1});person(1180,gy,{s,look:-1});
cLabel('linh',268,1700,{side:'left'});cLabel('an',1212,1700);
cBubble('i want it fast and complete.',370,1270,{to:[305,head],size:44,maxW:420});
cBubble('then i publish early, and correct it when a late one comes.',1040,1262,{to:[1175,head],size:44,maxW:560});
signature();
