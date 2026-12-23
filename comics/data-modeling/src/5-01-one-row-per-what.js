// size: 1500x2000
// out: comics/data-modeling/images/5-01-one-row-per-what.png
// kit: tools/comic-kit.js
// Reader gets: an is now the one who asks the question that finds most wrong totals: one row per what?
cCaption('epilogue: a week later, hoa has a total that looks too good',150,{size:64,maxW:1100});
const c=frame(200,330,1100,480,'editor','bookings and payments');
text('booking',250,c+80,42,'start',GREY);text('amount',800,c+80,42,'end',GREY);text('payment',920,c+80,42,'start',GREY);
line(230,c+110,1270,c+110,{strokeWidth:2.4});
[['deposit',185],['balance',265]].forEach(([p,d])=>{text('2',250,c+d,46,'start');text('3,000,000',800,c+d,46,'end');text(p,920,c+d,46,'start');});
line(230,c+300,1270,c+300,{strokeWidth:2.4});
highlight(435,c+320,405,72);
text('total 6,000,000',450,c+375,52,'start');text('?',990,c+378,70);
// tuan, smaller, in the background
person(1370,1560,{s:0.4,mood:'happy',look:-1});text('tuan',1370,1630,40);
const gy=1850,s=0.66,head=gy-790*s;
person(280,gy,{s,pose:'think',mood:'unsure',look:1});
person(980,gy,{s,mood:'happy',look:-1});
cBubble('my total is twice too big. why?',390,1080,{to:[290,head],size:48,maxW:380});
cBubble('one row per what?',900,1100,{to:[975,head],size:52,maxW:340});
cBubble('i asked that once.',1270,940,{to:[1372,1244],size:44,maxW:270,think:true});
cLabel('hoa',280+75*s,gy-200*s);cLabel('an',980+75*s,gy-200*s);
signature();
