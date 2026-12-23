// size: 1500x2000
// out: comics/data-modeling/images/4-07-many-to-many.png
// kit: tools/comic-kit.js
// Reader gets: a bridge table links many homes to many amenities, but each booking then appears once per amenity, so those rows must not be added up.
cCaption('a home has many amenities.\nan amenity is in many homes.',140,{size:60,maxW:1100});
rect(40,340,360,240);text('booking 118',220,410,44);text('Sunrise Suite',220,470,40);text('11,700,000',220,535,44);
rect(500,340,520,240);text('app.listing_amenities',760,410,40);text('listing_id, amenity_id',760,470,38);text('one row per pair',760,535,38,'middle',GREY);
const am=['air conditioning','pool','washer','wifi'];
line(402,460,498,460);
am.forEach((a,i)=>{const y=345+i*68;rect(1110,y,350,56,{strokeWidth:2.4});text(a,1285,y+40,38);line(1022,460,1108,y+28,{strokeWidth:2.4});});
// report
highlight(268,774,964,60);
rect(280,630,940,350);line(280,700,1220,700,{strokeWidth:2.4});
text('amenity',310,680,40,'start',GREY);text('amount_vnd',1190,680,40,'end',GREY);
am.forEach((a,i)=>{const y=720+i*66+32;text(a,310,y,42,'start');text('11,700,000',1190,y,42,'end');});
text('46,800,000',1190,1035,48,'end');line(950,1035,1200,1003,{strokeWidth:4.5});
text('each row is true. the sum is not.',300,1035,40,'start',GREY);
text('yes or no question? use EXISTS: it adds no rows',750,1100,42);
const gy=1880,s=0.5,head=gy-790*s;
person(220,gy,{s,mood:'happy',look:1});
person(1280,gy,{s,mood:'neutral',look:-1});
cBubble('so this booking counts for the pool, and for the wifi?',480,1285,{to:[235,head-6],size:44,maxW:560});
cBubble('yes. just never add the four rows together.',930,1610,{to:[1262,head],size:44,maxW:430});
cLabel('hoa',220+75*s,gy-200*s);cLabel('an',1280-75*s,gy-200*s,{side:'left'});
signature();
