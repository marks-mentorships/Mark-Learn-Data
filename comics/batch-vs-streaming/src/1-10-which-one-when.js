// size: 1500x2000
// out: comics/batch-vs-streaming/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/batch-vs-streaming/kit.js
// Reader gets: if nobody acts within minutes, take batch. If a few minutes late is fine, take micro-batch. If somebody must act on each event at once, take a stream.
cCaption('start with the bucket.\nopen the tap only for a reason.',150,{size:64,maxW:1300});
[['batch',['nobody acts on the number','within minutes.']],['micro-batch',['somebody acts during the day,','and a few minutes late is fine.']],['stream',['a person or a program must act','at once, and somebody is on call.']]].forEach(([n,ls],i)=>{
  const y=320+i*400;if(i===0)highlight(515,y+34,215,82);
  rect(60,y,1380,360,{strokeWidth:3.2});
  text(n,540,y+95,62,'start');text('take this when',540,y+160,42,'start',GREY);lines(ls,540,y+230,50,68);});
text('start here',1390,400,46,'end');
bvBucket(270,480,230,150,{handle:92,water:true});
[150,270,390].forEach(x=>bvCup(x,840,80,100,false,3));
const t=bvTap(170,1220,1);bvDrop(t[0],t[1]+50,17);
const gy=1920,s=0.5;
person(230,gy,{s,look:1,mood:'happy'});cLabel('an',230+44,gy-90);
cBubble('not sure? a bucket today can become a tap later.',800,1690,{to:[272,gy-790*s+34],size:46,maxW:600});
signature();
