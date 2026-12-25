// size: 1500x2000
// out: comics/batch-vs-streaming/images/1-04-stream.png
// kit: tools/comic-kit.js
// kit: comics/batch-vs-streaming/kit.js
// Reader gets: a stream has no schedule. A program that never stops takes each event when it comes, and the number is new within seconds.
cCaption('or no runs at all. a tap that stays open:\na stream handles each event as it comes.',150,{size:60,maxW:1400});
rect(60,410,200,130);text('the app',160,490,46);
const sp=bvTap(330,430,1.25,{pipe:68});
text('time',sp[0]-55,650,40,'end',GREY);text('booking, event',sp[0]+55,650,40,'start',GREY);
[['20:38','10 checked_in',720],['14:12','43 confirmed',835],['11:30','44 confirmed',950],['10:30','44 booked',1065],['9:12','43 booked',1180]].forEach(([t,e,y])=>{
  bvDrop(sp[0],y-10,24);text(t,sp[0]-55,y+8,46,'end');text(e,sp[0]+55,y+8,46,'start');});
frame(220,1280,650,330,'editor','the dashboard');
text('booking 43',545,1425,56);
highlight(290,1467,510,76);
text('on the page in seconds',545,1522,44);
rect(880,380,560,220,{strokeWidth:3});
text('the program never stops',1160,445,44);lines(['wait, take one, count it,','wait, take one, count it, ...'],1160,510,40,54,'middle');
const gy=1800,s=0.76;
person(1230,gy,{s,look:-1,mood:'happy'});
cBubble('no event waits\nfor 6:00, or for\nthe next cup.',1190,900,{to:[1225,gy-790*s-6],size:44,maxW:460});
cLabel('an',1230+75*s,gy-200*s);
lines(['some stream tools use very small','batches inside.'],90,1740,40,56,'start',GREY);
signature();
