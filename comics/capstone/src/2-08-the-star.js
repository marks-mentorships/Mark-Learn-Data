// size: 1500x2000
// out: comics/capstone/images/2-08-the-star.png
// kit: tools/comic-kit.js
// Reader gets: a star has the events in the middle and the things that describe them around it, so any question is one join away.
cCaption('the bookings go in the middle. what describes them goes around.',130,{size:60});
const dim=(x,y,w,n,fs)=>{rect(x,y,w,90+fs.length*48);text(n,x+w/2,y+50,42);line(x,y+68,x+w,y+68,{strokeWidth:2.2});
  fs.forEach((f,i)=>text(f,x+w/2,y+116+i*48,38));};
dim(40,290,460,'dim_listings',['2','Rooftop Studio 2','Hanoi']);
dim(1000,290,460,'dim_users',['5','guest_0005','VN']);
rect(470,600,560,420,{strokeWidth:3.6}); text('fct_bookings',750,658,46); line(470,680,1030,680,{strokeWidth:2.4});
[['booking_id','44'],['user_id','5'],['listing_id','2'],['paid_date','2020-01-05'],['nights','2'],['revenue','244.26']].forEach(([k,v],i)=>{
  text(k,500,732+i*52,40,'start'); text(v,1000,732+i*52,40,'end');});
dim(520,1100,460,'dim_dates',['2020-01-05','Sunday']);
line(270,524,470,730); text('listing_id',345,660,40,'end');
line(1230,524,1030,730); text('user_id',1155,660,40,'start');
line(750,1020,750,1100); text('paid_date',775,1072,40,'start');
highlight(1010,1302,100,66);
text('one join, one sum(nights):',990,1349,48,'end'); text('58',1060,1351,58);
text('first week loaded',W/2,1405,38,'middle',GREY);
const gy=1825,s=0.48,head=gy-790*s;
person(140,gy,{s,pose:'rest',mood:'happy',look:1});
person(1360,gy,{s,pose:'rest',mood:'happy',look:-1});
text('hoa',140,gy+65,48); text('an',1360,gy+65,48);
cBubble('how many nights were booked in hoi an?',540,1560,{to:[165,head-5],size:44,maxW:520});
cBubble('nights in the middle, the city one step away.',920,1770,{to:[1335,head-5],size:44,maxW:580});
signature();
