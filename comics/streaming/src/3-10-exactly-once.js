// size: 1500x2000
// out: comics/streaming/images/3-10-exactly-once.png
// kit: tools/comic-kit.js
// Reader gets: a Kafka transaction makes several messages appear together or not at all, but it stops at the edge of Kafka.
const p3box=(x,y,w,h,o={})=>rect(x,y,w,h,Object.assign({fill:'#fff',fillStyle:'solid',strokeWidth:2.8},o));
const p3cross=(x,y,r=28,c=INK)=>{line(x-r,y-r,x+r,y+r,{stroke:c,strokeWidth:4});line(x-r,y+r,x+r,y-r,{stroke:c,strokeWidth:4});};
cCaption('tuan\u2019s app writes to two topics. a card is refused in between. what do readers see?',150,{size:60,maxW:1200});
rect(80,330,1340,390,{strokeWidth:3,strokeLineDash:[22,16],roughness:0.8});
text('a Kafka transaction',750,390,48);
text('new-bookings',130,450,42,'start');
for(let i=0;i<10;i++)p3box(130+i*105,470,105,80);
text('1005',130+4*105+52,524,40);line(130+4*105+8,530,130+5*105-8,495,{strokeWidth:4});
text('new-payments',130,620,42,'start');
for(let i=0;i<9;i++)p3box(130+i*105,640,105,60);
text('test: 10 bookings. the card for number 1005 is refused',750,785,42);
text('aborted: still in the log. by default, python readers skip it',750,845,40,'middle',GREY);
p3box(80,880,780,120);text('without a transaction:',470,930,40);text('10 bookings, 9 payments',470,980,40);
p3box(920,880,500,120);text('with: 9 and 9',1170,955,44);
text('begin_transaction()',80,1080,44,'start');
text('then commit_transaction()',80,1140,44,'start');
text('or abort_transaction()',80,1200,44,'start');
cyl(880,1030,170,180);text('DuckDB',965,1145,38);
p3box(1140,1065,230,140);line(1140,1065,1255,1140);line(1255,1140,1370,1065);
text('not covered',1125,1262,44);
highlight(100,1304,1300,68);
text('for a table: at least once + harmless repeats = counted once',750,1351,44);
const gy=1840,s=0.44,head=gy-790*s;
person(160,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1320,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('so exactly once is about the result, not the delivery.',790,1515,{to:[1315,head-5],size:44,maxW:760});
cBubble('and your table is outside. you already fixed that.',650,1775,{to:[195,head-5],size:44,maxW:720});
text('tuan',160,1908,44);cLabel('an',1320-70*0.44,gy-200*0.44,{side:'left'});
signature();
