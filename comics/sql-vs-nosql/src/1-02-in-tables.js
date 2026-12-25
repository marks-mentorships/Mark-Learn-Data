// size: 1500x2000
// out: comics/sql-vs-nosql/images/1-02-in-tables.png
// kit: tools/comic-kit.js
// kit: comics/sql-vs-nosql/kit.js
// Reader gets: a relational (SQL) database keeps each fact once, and gives each kind of thing its own table. the screen of booking 44 needs six tables, tied together by five joins.
cCaption('an keeps each fact once, in six tables.\nfive joins make the screen.',130,{size:60,maxW:1400});
// joins first, the tables sit on top
const J=o=>Object.assign({strokeWidth:4.2,roughness:1},o);
curve([[130,520],[150,720],[300,1010]],J());
curve([[1105,510],[1250,600],[1370,690]],J());
curve([[640,790],[600,900],[560,1010]],J());
curve([[110,1100],[215,1200],[296,1340]],J());
curve([[160,1112],[600,1190],[900,1250],[1010,1340]],J());
tab(60,380,'users',[['id',100,'end'],['full_name',300]],[['5','Jia Koh']]);
tab(1040,380,'cities',[['id',100,'end'],['city_name',280]],[['1','Hanoi']]);
tab(560,680,'listings',[['id',100,'end'],['title',370],['room_type',250],['city_id',160,'end']],[['2','Lake View Studio','entire home','1']]);
tab(60,980,'bookings',[['id',120,'end'],['user_id',180,'end'],['listing_id',220,'end'],['check_in',260],['amount_vnd',270,'end']],[['44','5','2','2020-01-14','1,500,000']],{hi:[0,0],hw:1050});
tab(60,1340,'payments',[['booking_id',240,'end'],['kind',130]],[['44','full']]);
tab(780,1340,'reviews',[['booking_id',240,'end'],['rating',150,'end']],[['44','5']]);
num(1,163,745);num(2,1250,600);num(3,596,885);num(4,215,1200);num(5,600,1190);
text('join: put rows together that share an id',60,1560,44,'start');
text('SQL: a language to ask tables questions',60,1622,44,'start');
lines(['all six together:','a relational database'],750,435,42,54,'middle',GREY);
text('a listing is a home',745,654,42,'start',GREY);
const gy=1870,s=0.55,head=gy-790*s;
person(1330,gy,{s,mood:'happy',look:-1});
cBubble('six tables, one screen.\nput together each time.',610,1790,{to:[1250,head+110],size:46,maxW:700});
cLabel('an',1330-60*s,gy-170*s,{side:'left'});
signature();
