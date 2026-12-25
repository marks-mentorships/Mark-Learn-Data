// size: 1500x2000
// out: comics/batch-vs-streaming/images/1-01-i-want-it-live.png
// kit: tools/comic-kit.js
// kit: comics/batch-vs-streaming/kit.js
// Reader gets: at 10:05 the dashboard still shows the morning: 42 bookings, not 43. Before you make it live, ask what somebody will do differently with the new number (data freshness).
cCaption('linh wants a live dashboard.\nan asks one question first.',150,{size:64,maxW:1300});
frame(70,340,800,540,'editor','the dashboard');
text('42',250,560,150);text('bookings',250,630,46);
text('updated at 6:00',250,700,42,'middle',GREY);
text('id',490,475,40,'end',GREY);text('booked on',540,475,40,'start',GREY);
line(430,495,830,495,{strokeWidth:2.4});
[['40','31 dec, 7:29',555],['41','31 dec, 8:06',620],['42','31 dec, 16:24',685]].forEach(([a,b,y])=>{text(a,490,y,42,'end');text(b,540,y,42,'start');});
rect(430,725,400,85,{stroke:GREY,strokeWidth:2.4,strokeLineDash:[12,12],disableMultiStroke:true});
text('43 is missing',630,782,42,'middle',GREY);
text('dashboard: a page of numbers',470,935,40,'middle',GREY);
lines(['the app, where','guests book homes'],1210,336,44,54,'middle');
rect(1010,430,400,270,{strokeWidth:4});
highlight(1055,470,310,80);
text('booking 43',1210,528,52);text('today, 9:12',1210,600,46);text('3,000,000 VND',1210,665,42);
bvClock(1140,840,80,10,5);text('10:05',1250,850,60,'start');text('4 january',1250,905,40,'start',GREY);
const gy=1800,s=0.74,head=gy-790*s;
person(210,gy,{s,mood:'unsure',look:1});person(1260,gy,{s,mood:'happy',look:-1,pose:'think'});
cBubble('this page is four\nhours old. i want\nit live!',610,1125,{to:[240,head+6],size:46,maxW:520});
cBubble('at 10:05, what will\nyou do with 43 that you\ncannot do with 42?',740,1510,{to:[1200,head+80],size:46,maxW:600});
text('linh, founder',230,1870,44);text('an, analyst',1260,1870,44);
signature();
