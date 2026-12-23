// size: 1500x2000
// out: comics/sql/images/3-09-the-lost-day.png
// kit: tools/comic-kit.js
// Reader gets: a date without a time means midnight, so BETWEEN loses the last day; use >= the start and < the next start.
cCaption("how many bookings in january? an's first answer is 45. two are missing.",130,{size:62,maxW:1250});
highlight(1110,715,180,135);
text("BETWEEN '2020-01-01' AND '2020-01-31'",90,355,40,'start');
rect(90,375,890,60,{strokeWidth:3,fill:GREY,fillStyle:'hachure',hachureGap:26,fillWeight:1});
text('00:00',915,480,38); text('45',1040,422,56,'start');
text(">= '2020-01-01' AND < '2020-02-01'",90,545,40,'start');
rect(90,565,1310,60,{strokeWidth:3,fill:GREY,fillStyle:'hachure',hachureGap:26,fillWeight:1});
text('47',1370,545,56);
line(90,670,1400,670,{strokeWidth:3.4});
[90,980,1400].forEach(x=>line(x,650,x,690,{strokeWidth:3.4}));
line(980,440,980,650,{stroke:GREY,strokeWidth:2}); line(1400,630,1400,650,{stroke:GREY,strokeWidth:2});
[[1150,'84','14:29'],[1250,'85','14:45']].forEach(([x,id,t])=>{ell(x,740,26,26,{fill:INK,fillStyle:'solid'});text(id,x,795,38);text(t,x,840,38);});
text('jan 1',90,730,40,'start'); text('jan 31',980,730,40); text('feb 1',1430,730,40,'end');
frame(40,890,760,270,'editor','january.sql');
const w="  AND created_at < '2020-02-01';";
lines(['FROM bookings',"WHERE created_at >= '2020-01-01'",w],70,1008,40,56);
ell(433,1108,44,54,{stroke:BLUE,strokeWidth:4});
const gy=1900,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'happy',look:1});
person(1360,gy,{s,mood:'happy',look:-1});
cLabel('linh',178,gy-220*s);
cLabel('an',1322,gy-220*s,{side:'left'});
cBubble('january has 31 days, you know.',420,1320,{to:[165,head],size:46,maxW:420});
cBubble('my query stopped the moment january 31 began.',1080,1320,{to:[1335,head],size:46,maxW:430});
signature();
