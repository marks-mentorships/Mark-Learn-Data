// size: 1500x2000
// out: comics/sql/images/3-07-first-one-row-each.png
// kit: tools/comic-kit.js
// Reader gets: to fix a fan-out, first add up the many side to one row per booking, then join.
const tick=(x,y)=>curve([[x,y],[x+14,y+20],[x+52,y-30]],{strokeWidth:5});
const cross=(x,y)=>{line(x,y-25,x+45,y+20,{strokeWidth:5});line(x+45,y-25,x,y+20,{strokeWidth:5});};
cCaption('the fix: squeeze the payments to one row per booking first. then join.',120,{size:60,maxW:1250});
frame(30,280,1440,580,'editor','fixed.sql');
lines(['WITH paid_per_booking AS (','    SELECT booking_id, SUM(amount) AS paid','    FROM payments',"    WHERE status = 'paid'",'    GROUP BY booking_id',')',
  'SELECT SUM(b.guests) AS guests, SUM(p.paid) AS paid_amount','FROM bookings AS b','LEFT JOIN paid_per_booking AS p ON p.booking_id = b.id',"WHERE b.status = 'completed';"],60,392,38,49);
[[900,362,925,362],[925,362,925,642],[925,642,900,642]].forEach(l=>line(...l,{strokeWidth:3}));
text('one row per booking',950,515,40,'start');
text('all completed bookings',40,915,40,'start');
rect(40,940,440,110,{strokeWidth:3}); text('before: 474 guests',52,1007,38,'start'); cross(418,997);
highlight(648,965,218,60);
rect(510,940,440,110,{strokeWidth:3}); text('after: 372 guests',530,1008,40,'start'); tick(880,1000);
text('27336.65 paid, both times',495,1095,40);
// two payment cards pressed into one
['33.00','77.00'].forEach((a,i)=>{rect(1000,915+i*90,160,70,{strokeWidth:2.6});text(a,1080,963+i*90,38);
  arrow([[1170,950+i*90],[1200,960+i*70],[1232,975+i*40]],{strokeWidth:2.6});});
rect(1245,955,200,80,{strokeWidth:3.4}); text('110.00',1345,1010,42);
text('SUM(DISTINCT guests) is no fix: it adds each different number once',750,1157,38,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'happy',look:1});
person(1360,gy,{s,mood:'happy',look:-1});
cLabel('an',178,gy-220*s);
cLabel('tuan',1322,gy-220*s,{side:'left'});
cBubble('102 guests who never existed.',420,1320,{to:[165,head],size:46,maxW:420});
cBubble('count before the join, and after it.',1080,1320,{to:[1335,head],size:46,maxW:470});
signature();
