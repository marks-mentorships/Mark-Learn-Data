// size: 1500x2000
// out: comics/sql/images/4-07-read-the-plan.png
// kit: tools/comic-kit.js
// Reader gets: EXPLAIN shows the steps the database chose; read them from the bottom up and look at the row counts.
cCaption('EXPLAIN shows what the database does with a query. the data starts at the bottom.',130,{size:60,maxW:1300});
frame(250,260,1000,350,'editor','plan.sql');
lines(['EXPLAIN ANALYZE','SELECT b.id, l.title','FROM bookings AS b','JOIN listings AS l ON l.id = b.listing_id',"WHERE b.status = 'completed';"],290,378,38,48);
const box=(x,y,w,h,ls)=>{rect(x,y,w,h);lines(ls,x+w/2,y+55,40,52,'middle');};
highlight(655,852,190,48);
box(420,682,660,240,['Hash Join','listing_id = id']);
text('183 rows',750,890,40);
box(50,1050,660,250,['Table Scan','bookings',"Filters: status = 'completed'",'183 rows']);
box(800,1050,560,250,['Table Scan','listings','22 rows']);
arrow([[380,1042],[440,980],[560,932]],{strokeWidth:3});
arrow([[1080,1042],[1030,980],[940,932]],{strokeWidth:3});
arrow([[1420,1040],[1432,860],[1400,690]],{stroke:BLUE,strokeWidth:6});
text('read up',1390,650,44,'middle');
lines(['EXPLAIN only guesses: ~80 rows.','EXPLAIN ANALYZE runs the query and counts: 183'],750,1370,40,50,'middle');
lines(['22 of 24 listings: no booking has a listing_id above 22,','so DuckDB skips the rest'],750,1475,38,44,'middle',GREY);
const gy=1900,s=0.42,head=gy-790*s;
person(120,gy,{s,pose:'point',mood:'neutral',look:1,to:[215,1590]});
person(1380,gy,{s,pose:'think',mood:'happy',look:-1});
cLabel('tuan',150,gy-200*s);
cLabel('an',1350,gy-200*s,{side:'left'});
cBubble('compare the rows, not the seconds.',520,1665,{to:[140,head],size:44,maxW:400});
cBubble('183 go in, 183 come out. no fan-out.',965,1815,{to:[1345,head],size:44,maxW:420});
signature();
