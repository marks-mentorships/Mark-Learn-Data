// size: 1500x2000
// out: comics/streaming/images/2-03-hot-key.png
// kit: tools/comic-kit.js
// Reader gets: a key with few values fills one partition, so choose an id that has many values and must stay in order.
cCaption('an tries the city as the key. one partition gets most of the work.',140,{size:64});
text('392 messages in 3 partitions',W/2,340,44,'middle',GREY);
const base=1060,k=2.2;
const bar=(x,v,p,hl)=>{const h=v*k,y=base-h,n=Math.max(1,Math.round(v/22)),bh=h/n;
  if(hl)highlight(x-22,y-12,154,h+24);
  for(let i=0;i<n;i++)rect(x,y+i*bh,110,bh,{strokeWidth:2.8,roughness:1});
  text(String(v),x+55,y-22,46);text(String(p),x+55,base+52,42);};
text('key = city',375,410,52); text('key = booking_id',1125,410,52);
bar(170,44,0); bar(320,92,1); bar(470,256,2,true);
bar(920,142,0); bar(1070,130,1); bar(1220,120,2);
line(130,base,620,base); line(880,base,1370,base);
text('partition',375,base+100,38,'middle',GREY); text('partition',1125,base+100,38,'middle',GREY);
text('Da Nang',225,base+145,38); text('Hoi An,',375,base+145,38); text('Hue',375,base+190,38); text('Hanoi',525,base+145,38);
// sweat drops by the tall bar
[[625,520],[650,590],[620,660]].forEach(([x,y])=>curve([[x,y-20],[x+13,y+12],[x,y+22],[x-13,y+12],[x,y-20]],{strokeWidth:2.4,roughness:0.6}));
lines(cWrap('only 4 cities. more partitions would not help: one key stays in one partition',720,40),400,1310,40,50,'middle');
text('200 bookings, spread out',1125,1320,40);
const gy=1880,s=0.55,head=gy-790*s;
person(1200,gy,{s,pose:'think',mood:'unsure',look:-1});
cLabel('an',1250,gy-200);
cBubble('ask first: which events must stay in order together? that id is the key.',560,1680,{to:[1125,head+80],size:46,maxW:600});
signature();
