// size: 1500x2000
// out: comics/streaming/images/1-02-table-or-stream.png
// kit: tools/comic-kit.js
// Reader gets: a table row holds only the latest state, while a stream keeps every change that led to it.
cCaption('a table says how things are now. a stream says everything that happened.',140,{size:62});
text('the app\u2019s table',150,360,48,'start');
highlight(1110,480,180,66);
rect(150,390,1200,170,{strokeWidth:3});line(150,470,1350,470);
[450,750,1050].forEach(x=>line(x,390,x,560,{strokeWidth:1.8,stroke:GREY}));
[['id','1116'],['user_id','3'],['listing_id','40'],['status','paid']].forEach(([h,v],i)=>{text(h,300+i*300,445,40,'middle',GREY);text(v,300+i*300,528,46);});
arrow([[520,890],[500,740],[520,580]],{stroke:BLUE,strokeWidth:3.6});
lines(['you can rebuild the','table from this'],560,700,40,54,'start');
arrow([[1180,580],[1200,740],[1180,890]],{stroke:GREY,strokeWidth:2.6});
line(1150,700,1240,780,{stroke:GREY,strokeWidth:4});line(1240,700,1150,780,{stroke:GREY,strokeWidth:4});
text('the stream',150,880,48,'start');
[[150,'evt-0004','booking_created','09:03:31 utc'],[800,'evt-0011','booking_paid','09:08:33 utc']].forEach(([x,id,t,at])=>{
  rect(x,910,550,230,{strokeWidth:3});lines([id,t,'1116'],x+275,975,44,62,'middle');text(at,x+275,1195,40,'middle',GREY);});
arrow([[715,1025],[750,1020],[785,1025]]);
const gy=1900,s=0.52,head=gy-790*s;
person(240,gy,{s,mood:'happy',look:1});person(1330,gy,{s,mood:'neutral',look:-1});
cLabel('linh',200,gy-200,{side:'left'});cLabel('tuan',1290,gy-200,{side:'left'});
cBubble('when did they pay?',660,1400,{to:[280,head+10],size:48,maxW:420});
cBubble('the table forgot. an event is a fact with a time.',720,1660,{to:[1285,head+40],size:44,maxW:600});
signature();
