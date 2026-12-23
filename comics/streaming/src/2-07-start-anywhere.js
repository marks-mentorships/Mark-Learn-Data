// size: 1500x2000
// out: comics/streaming/images/2-07-start-anywhere.png
// kit: tools/comic-kit.js
// Reader gets: because the log keeps everything, you can start reading at an exact offset or at a moment in time.
cCaption('bao asks what happened from ten o\u2019clock on. an does not have to read it all.',120,{size:60});
const X=720,bw=110;
highlight(X-130,292,260,62);
text('10:00 utc',X,338,48);
[[0,59],[1,61],[2,53]].forEach(([p,off])=>{const y=385+p*135;
  text('partition '+p,250,y+55,38,'end'); text('...',295,y+55,40);
  for(let i=-3;i<4;i++){const x=X+i*bw;rect(x,y,bw,80,{strokeWidth:2.8,roughness:1});text(String(off+i),x+bw/2,y+120,38,'middle',i?GREY:INK);}
  text('...',1200,y+55,40);});
for(let y=360;y<790;y+=34)line(X,y,X,y+20,{strokeWidth:5,roughness:0.6});
arrow([[X+20,810],[900,822],[1100,810]],{strokeWidth:3});
text('219 deliveries from here on',1110,868,44);
text('from a time',60,940,46,'start');
text('consumer.offsets_for_times([...])',100,1005,40,'start');
text('gives the first offset at or after that time, for each partition',100,1060,38,'start',GREY);
text('from an address',60,1150,46,'start');
const top0=frame(60,1175,1380,200,'terminal');
text("$ ./rpk topic consume bookings -p 0 -o 7 -n 1 -f '%p %o %v\\n'",90,top0+52,38,'start');
text('0 7 {"event_id": "evt-0018", ...',90,top0+108,38,'start');
const gy=1900,s=0.5,head=gy-790*s;
person(170,gy,{s,mood:'neutral',look:1}); person(1330,gy,{s,mood:'happy',look:-1});
cLabel('bao',215,gy-190); cLabel('an',1285,gy-190,{side:'left'});
cBubble('only since ten, please.',680,1490,{to:[215,head+25],size:44,maxW:560});
cBubble('one look-up, three offsets, and i start there.',760,1775,{to:[1275,head+60],size:44,maxW:420});
signature();
