// size: 1500x2000
// out: comics/acid-vs-eventual/images/1-02-two-writes.png
// kit: tools/comic-kit.js
// kit: comics/acid-vs-eventual/kit.js
// Reader gets: a booking is two writes, the booking itself and the night on the calendar, and the app can die between them.
cCaption('one booking is two writes.\nwhat if the app dies between them?',130,{size:64,maxW:1300});
text('write: add or change a row',W/2,285,42,'middle',GREY);
rect(70,370,300,820,{strokeWidth:3.4});text('the app',220,440,54);
text('write 1',220,625,50);tickAt(210,680);
boltAt(220,845,1.1);
text('write 2',220,1010,50,'middle',GREY);text('not sent',220,1070,42,'middle',GREY);
arrow([[380,640],[460,632],[548,640]]);
line(380,1000,470,1000,{stroke:GREY,strokeDasharray:'4 14'});crossAt(500,1000,1);
cyl(560,330,870,915,{strokeWidth:3.6});
text('bookings',640,600,46,'start');
rect(635,625,720,205,{strokeWidth:3});line(635,690,1355,690,{strokeWidth:2.4});
const row=(xs,y,v,c)=>v.forEach((t,i)=>text(t,xs[i][0],y,42,xs[i][1],c));
const a=[[740,'end'],[800,'start'],[990,'start']];
row(a,667,['id','home','check_in'],GREY);row(a,740,['400','8','2020-07-26']);highlight(650,762,690,56);row(a,805,['401','8','2020-07-09']);
text('nights',640,905,46,'start');
rect(635,930,720,205,{strokeWidth:3});line(635,995,1355,995,{strokeWidth:2.4});
const b=[[660,'start'],[820,'start'],[1330,'end']];
row(b,972,['home','night','booking_id'],GREY);row(b,1045,['8','2020-07-08','358']);
rect(650,1063,690,60,{stroke:GREY,strokeWidth:2,strokeLineDash:[12,10]});text('no row for 2020-07-09',995,1107,42,'middle',GREY);
text('the database',995,1195,44,'middle',GREY);
const gy=1870,s=0.68,head=gy-790*s;
person(250,gy,{s,look:1,mood:'unsure'});cLabel('tuan',250+75*s,gy-190*s);
cBubble('tam has booking 401, but the night is still for sale. somebody else can buy it.',860,1540,{to:[295,head+60],size:52,maxW:640});
signature();
