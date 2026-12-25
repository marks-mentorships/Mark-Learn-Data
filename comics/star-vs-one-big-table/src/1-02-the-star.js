// size: 1500x2000
// out: comics/star-vs-one-big-table/images/1-02-the-star.png
// kit: tools/comic-kit.js
// kit: comics/star-vs-one-big-table/kit.js
// Reader gets: in a star schema a fact table (bookings) stands in the middle and dimension tables (home, guest, day) stand around it. Here every home has one row, and a join finds it by its id.
cCaption('a star schema: bookings in the middle,\nhome, guest and day around them.',140,{size:62});
highlight(208,527,1084,66);
const L=obTab(200,395,'dim_listing',[['listing_id',220,'end'],['title',380],['city_name',230],['room_type',270]],[[4,'Quiet Attic','Hanoi','entire home'],[8,'Train Street Flat','Hanoi','entire home'],[9,'Beach Cabin','Da Nang','entire home']],{size:40,note:'dimension: who, what, when'});
const F=obTab(160,850,'fct_bookings',[['booking_id',240,'end'],['listing_id',220,'end'],['guest_id',210,'end'],['date_id',240,'end'],['amount_vnd',270,'end']],[[327,4,34,20200522,'9,300,000'],[328,8,48,20200522,'2,700,000'],[329,9,39,20200522,'900,000']],{size:42,note:'fact: what happened'});
const G=obTab(60,1275,'dim_guest',[['guest_id',200,'end'],['name',260],['country',230]],[[34,'Ha Phan','Vietnam'],[39,'Jia Ong','Singapore'],[48,'Marcus Koh','Singapore']],{size:40,hh:58,rh:62});
const D=obTab(830,1275,'dim_date',[['date_id',235,'end'],['weekday',215],['month',150]],[[20200521,'thursday','may'],[20200522,'friday','may'],['...','','']],{size:40,hh:58,rh:62});
arrow([[F.cx(1)+40,F.y-4],[F.cx(1)+60,F.y-90],[F.cx(1)+90,L.b+14]],{stroke:BLUE,strokeWidth:4.5});
arrow([[F.cx(2),F.b+4],[F.cx(2)-60,F.b+70],[440,G.y-14]],{strokeWidth:3.4});
arrow([[F.cx(3),F.b+4],[F.cx(3)+70,F.b+60],[1190,D.y-14]],{strokeWidth:3.4});
const gy=1905,s=0.46,head=gy-790*s;
person(210,gy,{s,mood:'happy',look:1});cLabel('an',250,gy-110);
cBubble('home 8 has one row.\ni follow the 8,\nand i have the city.',760,1700,{to:[250,head+30],size:48,maxW:560});
signature();
