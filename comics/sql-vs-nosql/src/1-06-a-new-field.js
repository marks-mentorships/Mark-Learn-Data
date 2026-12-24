// size: 1500x2000
// out: comics/sql-vs-nosql/images/1-06-a-new-field.png
// kit: tools/comic-kit.js
// kit: comics/sql-vs-nosql/kit.js
// Reader gets: a document takes a new field at once, with its typing mistake too (flexible schema). a table wants the new column first, and refuses a name it does not know.
cCaption('what if the app adds a new field,\nand somebody types it wrong?',130,{size:62,maxW:1400});
const gy=980,s=0.7,head=gy-790*s;
person(1290,gy,{s,mood:'unsure',look:-1});
text('tuan',1290,gy+58,44);
paper(60,330,720,440,{fold:75,sw:3.6});
text('a new home',90,392,42,'start',GREY);
highlight(150,665,316,66);
lines(['{ "_id": 25,','   "title": "New House",','   "room_type": "entire home",','   "has_pol": true }'],90,462,48,82);
cBubble('oh. i wanted to write has_pool.',1000,860,{to:[1205,head+115],size:46,maxW:330});
arrow([[330,790],[345,900],[330,1040]],{strokeWidth:5});
text('save it',300,925,46,'end');
const row=(y,h,name,ls,ok)=>{rect(60,y,1380,h,{strokeWidth:3.2});text(name,95,y+64,50,'start');lines(ls,95,y+126,42,56);text(ok?'saved':'refused',1405,y+64,50,'end');};
row(1060,160,'documents',['a new field goes in at once. nobody checks the spelling.'],true);
row(1245,160,'documents with a rule you add',['error: Document failed validation (it breaks the rule)'],false);
row(1430,272,'a table',['error: column "has_pol" of relation "listings" does not exist','a relation is a table. add the new column first:','ALTER TABLE listings ADD COLUMN has_pool boolean;'],false);
text('a schema says which fields there are, and of which type.',60,1780,46,'start');
text('a table always has one. for documents, you decide.',60,1850,46,'start');
signature();
