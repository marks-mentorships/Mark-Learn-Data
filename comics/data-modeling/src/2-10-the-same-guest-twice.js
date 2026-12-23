// size: 1500x2000
// out: comics/data-modeling/images/2-10-the-same-guest-twice.png
// kit: tools/comic-kit.js
// Reader gets: counts of different guests do not add up across months, because a guest who comes back is counted again each month.
cCaption('hoa adds up the guests of three months. some of them came back.',140,{size:60,maxW:1250});
ell(580,400,430,270);ell(920,400,430,270);ell(750,540,400,270);
text('january 29',530,390,44);text('february 33',950,390,44);text('march 47',750,605,44);
text('29 + 33 + 47 = 109',750,745,50);line(520,740,980,720,{strokeWidth:4});
highlight(1050,772,76,64);
text('different guests in the quarter: 60',705,820,50);
curve([[1170,800],[1195,830],[1250,760]],{strokeWidth:5});
const y=frame(100,870,1300,390,'editor','guests in the quarter');
ell(578,y+56,605,72,{stroke:BLUE,strokeWidth:3});
lines(['SELECT count(DISTINCT f.guest_key) AS guests','FROM fct_bookings f','JOIN dim_date d ON d.date_key = f.booked_date_key','WHERE d.year = 2020 AND d.month <= 3','  AND f.guest_key <> -1;'],140,y+68,40,54);
text('guests who made a booking. -1 is left out.',750,1302,40,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});
person(1260,gy,{s,mood:'happy',look:-1});
cBubble('109 guests this quarter?',560,1450,{to:[255,head-6],size:46,maxW:380});
cBubble('60. for a new period, count again from the fact.',780,1725,{to:[1215,head+40],size:44,maxW:620});
cLabel('hoa',180,1740,{side:'left'});cLabel('an',1305,1740);
signature();
