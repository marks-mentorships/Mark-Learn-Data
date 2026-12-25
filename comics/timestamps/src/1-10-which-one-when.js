// size: 1500x2000
// out: comics/timestamps/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/timestamps/kit.js
// Reader gets: something happened: store the moment, and the place next to it. a plan on a wall clock: NTZ and the name of the zone. a daily report: one business time zone, converted once, for all reports.
cCaption('did it happen, is it planned,\nor do you count it per day?',130,{size:62});
const card=(y,name,why)=>{rect(60,y,1380,360,{strokeWidth:3.2});text(name,560,y+78,58,'start');text('take this when',560,y+138,42,'start',GREY);why.forEach((l,i)=>text(l,560,y+200+i*58,46,'start'));};
highlight(545,352,665,72);
card(330,'a moment (LTZ or TZ)',['something happened: a booking,','a payment. keep the zone name','in a column next to it.']);text('start here',1400,646,46,'end');
line(110,585,510,585,{strokeWidth:3.6});tsPin(310,585,1.25);text('03:30Z',310,650,54);
card(720,'a wall clock (NTZ) and a zone',['something is planned: a check-in,','a meeting. zones can change','their rules before that day.']);
tsNail(310,860,75);tsClock(310,860,75,14,0);text('14:00, Vietnam time:',310,985,40,'middle',GREY);text('Asia/Ho_Chi_Minh',310,1037,44);
card(1110,'one business time zone',['a report counts per day. convert','the moment once, for all reports,','then take the date.']);
line(100,1215,520,1215,{strokeWidth:3});line(100,1335,520,1335,{strokeWidth:3});[170,450].forEach(x=>line(x,1195,x,1355,{strokeWidth:5}));
text('4 january',310,1292,50);text('in Hanoi',310,1410,46);
const gy=1890,s=0.5,head=gy-790*s;
person(230,gy,{s,look:1,mood:'happy'});cLabel('linh',275,gy-60,{size:46});
cBubble('now an and i both see\n4,500,000 on the 4th.',800,1680,{to:[280,head+65],size:52,maxW:640});
signature();
