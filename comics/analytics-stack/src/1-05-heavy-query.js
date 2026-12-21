// size: 1500x2000
// out: comics/analytics-stack/images/1-05-heavy-query.png
// kit: tools/comic-kit.js
// Reader gets: a heavy report run straight on the app db competes with real users and slows the app down.
cCaption('an writes the query and runs it straight on the app db.',170,{size:64});
const ft=frame(70,320,940,480,'editor');text('bookings_by_city.sql',540,370,40);
lines(['select l.city, count(*)','from bookings b','join listings l on l.id = b.listing_id','where b.created_at >= \'2019-12-01\'','  and b.created_at < \'2020-01-01\'','group by l.city'],110,ft+70,40,56);
highlight(215,842,650,62);
text('scanning 100M booking rows...',540,885,44);
arrow([[1020,560],[1070,545],[1125,565]]);
cyl(1135,470,290,260);text('app db',1280,620,50);
ell(1280,400,300,92,{stroke:BLUE,strokeWidth:3.2});text('app slow!',1280,415,46);
// people
const gy=1860,s=0.6,head=gy-790*s;
person(360,gy,{s,pose:'point',to:[360+210*s,gy-560*s],mood:'unsure',look:1});
person(1130,gy,{s,pose:'rest',mood:'unsure',look:-1});
cBubble('the app is crawling! real users are waiting.',410,1110,{to:[365,head],size:48,maxW:520});
cBubble('oops. that\u2019s my query.',1110,1120,{to:[1125,head],size:48,maxW:340});
cLabel('tuan',360-70*s,gy-380*s,{side:'left'});
cLabel('an',1130+70*s,gy-380*s);
signature();
