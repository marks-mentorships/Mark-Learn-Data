// size: 1500x2000
// out: comics/dashboards/images/4-07-what-it-means-and-who-to-ask.png
// kit: tools/comic-kit.js
// Reader gets: the page itself should say what each number means, who owns it, and when its rule changed.
cCaption('an will not always be in the room. so the answers go on the page.',140,{size:58,maxW:1250});
highlight(95,837,250,52);
frame(50,290,1100,950,'browser','Homestay revenue');
text('Paid bookings',90,420,40,'start',GREY);ell(385,406,48,48,{strokeWidth:2.4});text('?',385,420,38);text('2,779',90,510,80,'start');
rect(440,380,680,140,{strokeWidth:2.4});line(410,406,440,406,{strokeWidth:2});text('Number of bookings with status',465,438,38,'start');text('paid, by booking date.',465,490,38,'start');
rect(80,550,1040,350,{strokeWidth:2.4});text('Definitions',105,610,44,'start');
['Average booking value: Paid revenue','divided by paid bookings for the same','period.','Owner: Hoa'].forEach((l,i)=>text(l,105,690+i*62,38,'start'));
rect(80,920,1040,295,{strokeWidth:2.4});text('What changed',105,980,44,'start');
['2026-04-01. Revenue. Old rule: paid and','pending. New rule: paid only. March 2026','was 1.35M and is now 1.20M.'].forEach((l,i)=>text(l,105,1060+i*62,38,'start'));
[[['what does','it mean?'],450],[['who do i','ask?'],740],[['what','changed?'],1080]].forEach(([t,y])=>{lines(t,1190,y,40,52,'start',GREY);});
text('the definitions come from one file, metrics.yml',600,1295,40,'middle',GREY);
const gy=1900,s=0.48,head=gy-790*s;
person(140,gy,{s,mood:'happy',look:1});
person(1360,gy,{s,mood:'happy',look:-1});
cBubble('so that\u2019s where my 0.15M went.',520,1435,{to:[170,head],size:44,maxW:420});
cBubble('and questions about booking value come to me.',820,1715,{to:[1320,head+10],size:44,maxW:520});
text('bao',140,1955,44);cLabel('hoa',1315,1720,{side:'left'});
signature();
