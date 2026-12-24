// size: 1500x2000
// out: comics/sql-vs-nosql/images/1-09-both.png
// kit: tools/comic-kit.js
// kit: comics/sql-vs-nosql/kit.js
// Reader gets: many apps use both kinds (polyglot persistence). the warehouse works best with tables, so most documents are opened into rows and columns, on the way in or inside.
cCaption('many apps use both.\nthe warehouse turns most of it into tables.',130,{size:62,maxW:1400});
text('SQL: the bookings',340,320,48);text('documents: a page for each home',1070,320,46);
can(60,345,560,440,80);can(700,345,740,440,80);
tab(187,540,'bookings',[['id',95,'end'],['listing_id',210,'end']],[['44','2']]);
paper(735,460,670,235,{fold:50});
lines(['{ "_id": 2, "amenities": [','     "wifi", "kitchen", "pool",','     "air conditioning" ] }'],755,530,42,64);
can(500,930,940,840,110);
tab(530,1290,'bookings',[['id',95,'end'],['listing_id',210,'end']],[['44','2']]);
tab(875,1290,'listing_amenities',[['listing_id',210,'end'],['amenity',325]],[['2','wifi'],['2','kitchen'],['2','pool'],['2','air conditioning']],{rh:72,hi:[0,1],hn:4});
text('the warehouse',690,1570,44);lines(['a database','for questions'],685,1630,40,50,'middle',GREY);
arrow([[340,800],[420,890],[610,970],[680,1080],[685,1215]],{strokeWidth:4.4});text('as it is',440,865,44,'start');
arrow([[1090,800],[1125,950],[1130,1215]],{strokeWidth:4.4});text('one row',1150,850,44,'start');text('per item',1150,904,44,'start');
const gy=1870,s=0.6,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
cBubble('now i can join them. SQL again.',240,1140,{to:[235,head-6],size:46,maxW:300});
cLabel('an',230+65*s,gy-160*s);
text('or load the JSON first, and open it inside.',470,1860,40,'start',GREY);
signature();
