// size: 1500x2000
// out: comics/analytics-stack/images/4-10-linh-answers.png
// kit: tools/comic-kit.js
// Reader gets: with trusted, shared definitions, the founder now answers her own question herself (self-service).
cCaption('months later, linh asks her old question again. this time, she answers it herself.',170,{size:60});
// self-service screen
frame(250,330,1000,550,'browser');text('self-service',445,379,40,'start',GREY);
text('\u201chow many bookings last month, by city?\u201d',290,470,42,'start');
rect(290,510,200,64,{strokeWidth:2.4});text('month',390,555,40);
rect(290,600,200,64,{strokeWidth:2.4});text('city',390,645,40);
highlight(550,560,420,120);
text('~310,000',570,660,100,'start');
text('bookings last month',570,740,40,'start',GREY);
text('about 10,000 a day',570,800,40,'start',GREY);
line(960,850,1220,850,{strokeWidth:2.4});
[120,135,115,140,130].forEach((h,i)=>rect(975+i*48,850-h,30,h,{strokeWidth:2.2}));
const gy=1860,s=0.65,head=gy-790*s;
person(450,gy,{s,pose:'wave',mood:'happy',look:1});
person(1150,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('last month, by city.\ni found it myself!',420,1060,{to:[460,head],size:46,maxW:520});
cBubble('she didn\u2019t need me. that\u2019s the point.',1130,1110,{to:[1150,head],size:44,maxW:480,think:true});
cLabel('linh',390,gy-200,{side:'left'});cLabel('an',1210,gy-200);
signature();
