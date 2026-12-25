// size: 1500x2000
// out: comics/replication-vs-sharding/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/replication-vs-sharding/kit.js
// Reader gets: fix slow queries, then take a bigger machine (vertical scaling). Take copies for too many reads or for a spare. Take shards last, when the writes or the data are too much for the biggest machine (horizontal scaling).
cCaption('what is too much: the questions,\nthe changes, or the data?',150,{size:64,maxW:1300});
[['a bigger machine',['you fixed the slow questions,','and it is still too slow.'],'start here'],['copies',['too many people ask,','or you need a spare.'],'replication'],['shards',['the changes or the data are too','much for the biggest machine.'],'sharding, last']].forEach(([n,ls,r],i)=>{
  const y=320+i*400;if(i===0)highlight(545,y+34,525,82);
  rect(60,y,1380,360,{strokeWidth:3.2});
  text(n,570,y+95,62,'start');text('take this when',570,y+160,42,'start',GREY);lines(ls,570,y+230,50,68);
  text(r,1400,y+80,42,'end',GREY);});
rvBook(110,510,90,115,{depth:6,ring:38,sw:2.6});arrow([[220,570],[245,566],[272,570]],{strokeWidth:3.2});
rvBook(300,360,205,275,{});
[0,1,2].forEach(k=>{rvBook(110+k*140,795,108,190,{depth:8,ring:48});text('all',164+k*140,905,42);});
['0','1','2','3'].forEach((t,k)=>{rvBook(110+k*105,1195,68,190,{depth:5,ring:48,sw:2.6});text(t,148+k*105,1305,44);});
const gy=1920,s=0.5;
person(230,gy,{s,look:1,mood:'happy'});cLabel('an',274,gy-90);
cBubble('too many changes?\nthen one more copy does not help.',820,1700,{to:[272,gy-790*s+34],size:46,maxW:900});
signature();
