// size: 1500x2000
// out: comics/capstone/images/4-06-say-what-it-means.png
// kit: tools/comic-kit.js
// Reader gets: a number needs its meaning next to it, or the next reader will guess a different rule.
cCaption('the same number on two pages. which one would you believe?',140,{size:60,maxW:1100});
frame(30,480,450,600,'browser');text('$1,200,000',255,830,68);
const ty=frame(560,340,910,860,'browser');
text('Homestay revenue',600,ty+75,52,'start');
text('Data through 2020-03-31',600,ty+140,40,'start',GREY);
text('Revenue',600,ty+230,40,'start',GREY);text('Paid bookings',1090,ty+230,40,'start',GREY);
text('$1,200,000',600,ty+305,64,'start');text('4,779',1090,ty+305,64,'start');
curve([[610,ty+520],[720,ty+480],[820,ty+500],[950,ty+430],[1100,ty+450],[1420,ty+350]]);
highlight(585,ty+575,750,185);
['Revenue is the amount of bookings','whose status is paid, counted on','the day they were paid.'].forEach((s,i)=>text(s,600,ty+625+i*55,40,'start'));
text('how old?',1340,ty+80,38,'middle',GREY);line(1255,ty+100,1105,ty+125,{strokeWidth:2.4});
text('what does it mean?',300,1190,40,'middle',GREY);line(495,1172,575,1105,{strokeWidth:2.4});
const gy=1900,s=0.42,head=gy-790*s;
person(230,gy,{s,look:1});person(1150,gy,{s,mood:'happy',look:-1});
text('bao',230,gy+75,46);text('linh',1150,gy+75,46);
cBubble('so pending is not in it. now i know.',350,1365,{to:[238,head],size:44,maxW:440});
cBubble('i can read this one without calling an.',1070,1365,{to:[1148,head],size:44,maxW:460});
signature();
