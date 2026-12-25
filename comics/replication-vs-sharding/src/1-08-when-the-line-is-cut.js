// size: 1500x2000
// out: comics/replication-vs-sharding/images/1-08-when-the-line-is-cut.png
// kit: tools/comic-kit.js
// kit: comics/replication-vs-sharding/kit.js
// Reader gets: the CAP theorem: when the line between two copies is cut (a network partition), a copy must refuse (consistency) or give an answer that may be old (availability). While the line works, you can have both if the copy waits for the news, so "two out of three" misleads.
cCaption('what if the line to a copy is cut?\nit can refuse, or risk an old answer.',150,{size:60,maxW:1400});
[[90,'main database','cancelled'],[1000,'copy 1','booked']].forEach(([x,t,st])=>{const b=rvBook(x,340,400,290,{title:t,size:48});
  text('booking 45',x+208,b+72,46,'middle',GREY);if(st==='cancelled')highlight(x+85,b+98,250,72);text(st,x+208,b+152,56);});
line(505,490,680,470,{strokeWidth:5});line(820,505,985,490,{strokeWidth:5});
[[680,470,1],[820,505,-1]].forEach(([x,y,d])=>[-16,0,16].forEach(k=>line(x,y,x+d*26,y+k,{strokeWidth:2.6})));
text('cut',750,440,50);lines(['network','partition (P)'],750,570,44,52,'middle');
text('since 7:47',290,700,44);text('it cannot know that',1210,700,44);
text('bao asks copy 1: "is booking 45 still on?"',W/2,810,50);
[[60,'refuse',['"sorry, i cannot','tell you now."'],['no wrong answer,','but no answer'],'consistency (C)'],[800,'answer',['"booked."','(it may be old)'],['an answer,','but maybe a wrong one'],'availability (A)']].forEach(([x,t,q,r,c])=>{
  rect(x,865,640,430,{strokeWidth:3.2});text(t,x+320,940,62);
  lines(q,x+320,1015,48,60,'middle');line(x+60,1105,x+580,1105,{strokeWidth:2,stroke:GREY});
  lines(r,x+320,1160,44,54,'middle');text(c,x+320,1268,42,'middle',GREY);});
text('or',750,1090,46);
text('having to pick one is the CAP theorem.',W/2,1362,50);
const gy=1890,s=0.54,head=gy-790*s;
person(170,gy,{s,look:1,mood:'unsure'});person(1330,gy,{s,look:-1,mood:'happy'});
cBubble('can i have both?',560,1490,{to:[190,head-6],size:44,maxW:600});
cBubble('yes, while the line works:\ncopy 1 waits for the news.\nonce it is cut, no.',830,1742,{to:[1288,head+34],size:42,maxW:760});
cLabel('bao, sales',210,gy-25,{size:42});cLabel('an',1290,gy-25,{side:'left'});
signature();
