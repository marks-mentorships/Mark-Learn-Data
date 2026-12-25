// size: 1500x2000
// out: comics/batch-vs-streaming/images/1-02-batch.png
// kit: tools/comic-kit.js
// kit: comics/batch-vs-streaming/kit.js
// Reader gets: a batch job runs on a schedule and works through everything that came since the last run. Once a day at 6:00, an event waits 14 hours on average.
cCaption('a job runs on a schedule: every day at 6:00.\nit takes all new events since the last run.',150,{size:60,maxW:1480});
const bx=575;
bvBucket(bx,560,1040,890,{handle:210});
highlight(400,520,350,86);
text('one batch',bx,582,60);
[['time',290,'end'],['booking',330,'start'],['event',500,'start'],['waits until 6:00',985,'end']].forEach(([t,x,a])=>text(t,x,750,40,a,GREY));
line(170,775,985,775,{strokeWidth:2.6});
[['9:12','43','booked','20 h 48 min'],['10:30','44','booked','19 h 30 min'],['11:30','44','confirmed','18 h 30 min'],['14:12','43','confirmed','15 h 48 min'],['20:38','10','checked_in','9 h 22 min']].forEach((r,i)=>{
  const y=850+i*105;text(r[0],290,y,42,'end');text(r[1],430,y,42,'end');text(r[2],500,y,42,'start');text(r[3],965,y,42,'end');});
lines(['five events: things that','happened on 4 january 2020'],bx,1360,40,54,'middle',GREY);
text('all 1,428 events, 239 mornings:',90,1630,48,'start');
text('an event waits 14 hours, on average.',90,1710,54,'start');
lines(['a job: a program that starts, does its','work, and stops. each start is one run.'],90,1805,42,58,'start',GREY);
const gy=1790,s=0.62;
bvClock(1285,500,86,6);text('6:00',1285,650,52);text('5 january',1285,710,40,'middle',GREY);
person(1285,gy,{s,look:-1,mood:'happy'});
cBubble('the clock\nstarts it.\ni sleep.',1280,980,{to:[1285,gy-790*s-6],size:44,maxW:400});
text('tuan, engineer',1270,1860,44);
signature();
