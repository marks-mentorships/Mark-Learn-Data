// size: 1500x2000
// out: comics/sql-vs-nosql/images/1-03-in-one-document.png
// kit: tools/comic-kit.js
// kit: comics/sql-vs-nosql/kit.js
// Reader gets: a document store, one kind of NoSQL, keeps the whole booking as one document in JSON: one read brings the whole screen.
cCaption('tuan keeps the screen together, as one document.',150,{size:64,maxW:1000});
text('often written as JSON: each field has a name and a value',W/2,320,42,'middle',GREY);
paper(360,370,1080,1055,{fold:100,sw:4});
highlight(395,415,240,72);
lines(['{ "_id": 44,','  "check_in": "2020-01-14",','  "amount_vnd": 1500000,'],405,470,46,72);
const part=(y,h,ls,from)=>{rect(430,y,970,h,{strokeWidth:2.2});lines(ls,455,y+58,46,68);text(from,1375,y+h-22,40,'end',GREY);};
part(650,90,['"guest": { "id": 5, "name": "Jia Koh" },'],'users');
part(762,300,['"home": { "id": 2,','   "title": "Lake View Studio",','   "room_type": "entire home",','   "city": "Hanoi" },'],'listings, cities');
part(1084,158,['"payments": [ { "kind": "full",','   "amount_vnd": 1500000 } ],'],'payments');
part(1264,90,['"review": { "rating": 5 }'],'reviews');
text('... }',405,1402,46,'start');
const gy=1840,s=0.55,head=gy-790*s;
person(180,gy,{s,mood:'happy',look:1});
cBubble('one document, one read. the screen is already put together.',850,1640,{to:[240,head+75],size:50,maxW:620});
text('tuan',180,1905,44);
text('a document store is one kind of NoSQL (“not only SQL”)',300,1868,42,'start');
signature();
