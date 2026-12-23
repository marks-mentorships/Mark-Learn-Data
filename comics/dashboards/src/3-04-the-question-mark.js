// size: 1500x2000
// out: comics/dashboards/images/3-04-the-question-mark.png
// kit: tools/comic-kit.js
// Reader gets: put a ? in the SQL where the value goes, and pass the value beside it.
cCaption('the choice must reach the query. a question mark holds its place.',150,{size:62,maxW:1250});
text('City',300,385,46,'start');rect(420,330,420,80);text('Da Nang',450,386,46,'start');line(775,360,795,380);line(795,380,815,360);
highlight(762,724,46,54);
frame(100,480,1300,580,'editor','revenue_app.py');
lines(['SELECT sum(amount)','FROM fct_bookings','JOIN dim_listings USING (listing_id)',"WHERE status = 'paid' AND city = ","  AND created_at BETWEEN DATE '2026-03-01'","                     AND DATE '2026-03-31'"],140,600,40,56);
text('?',785,768,48);
text('con.execute(SQL, [city])',140,1010,40,'start');
arrow([[845,380],[960,480],[930,660],[822,748]],{stroke:BLUE,strokeWidth:4});
text('Da Nang',965,625,40,'start');
text('Paid revenue',330,1140,46);text('$316,520',330,1245,96);
lines(["want an 'All cities' choice?","(? = 'All cities' OR city = ?),",'and pass the value twice'],1040,1125,38,52,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(1300,gy,{s,pose:'point',to:[1130,1540],mood:'happy',look:-1});
cBubble('the value travels next to the query, not inside it.',690,1440,{to:[1270,head+20],size:46,maxW:600});
cLabel('an',1240,1830,{side:'left'});
signature();
