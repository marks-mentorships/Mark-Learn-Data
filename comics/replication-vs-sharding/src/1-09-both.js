// size: 1500x2000
// out: comics/replication-vs-sharding/images/1-09-both.png
// kit: tools/comic-kit.js
// kit: comics/replication-vs-sharding/kit.js
// Reader gets: many large systems do both: they split the data into shards, and every shard has its own copies. Kafka calls such a part a partition, and usually keeps copies of each one.
cCaption('copies or shards? you can have both.\nmany large systems split, then copy each part.',150,{size:60,maxW:1500});
highlight(560,350,240,800);
[0,1,2,3].forEach(m=>{const x=330+m*255;text('shard '+m,x+98,410,50);
  [0,1,2].forEach(k=>{const y=445+k*235,dead=m===1&&k===0;rvBook(x,y,190,185,{depth:8,stroke:dead?GREY:INK});
    lines(['guests',['4, 8 ...','1, 5 ...','2, 6 ...','3, 7 ...'][m]],x+100,y+80,42,56,'middle',dead?GREY:INK);});});
rvCross(680,535,3.2,{strokeWidth:7});
arrow([[794,595],[820,680],[797,755]],{strokeWidth:3.6,stroke:BLUE});
['main','copy 1','copy 2'].forEach((t,k)=>text(t,70,555+k*235,48,'start'));
text('4 shards, 3 machines each: 12 machines',W/2,1235,54);
text('one breaks? a copy of that shard takes over.',W/2,1305,46);
const gy=1890,s=0.52,head=gy-790*s;
person(140,gy,{s,look:1,mood:'unsure'});person(1330,gy,{s,look:-1,mood:'happy'});
cBubble('12 machines for\n400 bookings?',500,1470,{to:[160,head-6],size:44,maxW:600});
cBubble('no! one machine and\na spare are plenty.',825,1702,{to:[1290,head+30],size:44,maxW:700});
cLabel('linh',180,gy-150);cLabel('tuan',1290,gy-85,{side:'left'});
lines(['Kafka, a store for events, calls each part a partition.','the P in CAP is another partition: a cut line.'],235,1884,38,48,'start',GREY);
signature();
