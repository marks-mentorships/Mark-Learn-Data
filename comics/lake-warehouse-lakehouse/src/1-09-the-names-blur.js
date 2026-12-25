// size: 1500x2000
// out: comics/lake-warehouse-lakehouse/images/1-09-the-names-blur.png
// kit: tools/comic-kit.js
// kit: comics/lake-warehouse-lakehouse/kit.js
// Reader gets: warehouses read open tables and lakes have tables too. so do not ask for the name: ask who manages the files and which engines need them.
cCaption('linh looks at real tools. each one does more than its name says.',130,{size:62,maxW:1200});
// a warehouse with files
cyl(60,320,470,585);text('warehouse',295,480,50);
lTable(100,510,[['id',110,'end'],['amount_vnd',280,'end']],[[237,'3,700,000'],[238,'400,000']],{size:40,rh:60});
lFile(150,730,280,90,['photo.jpg'],{size:42});
// a lakehouse with a table
text('lakehouse',1185,335,50);
lHouse(980,470,410,300,{roof:110,stilts:200});
lTable(1000,500,[['id',100,'end'],['amount_vnd',270,'end']],[[237,'3,700,000'],[238,'400,000']],{size:40,rh:60});
text('SQL works here',1185,740,42);
lWave(702,1500,935);
line(0,906,700,904,{strokeWidth:3});line(700,904,706,1040,{strokeWidth:3});
[1,2,3].forEach(i=>lFile(1000+(i-1)*140,985,115,80,['file'],{size:40}));
arrow([[540,620],[720,590],[965,610]],{strokeWidth:3.4});text('the warehouse',745,500,42);text('reads the lake',745,552,42);
// two questions
highlight(195,1112,675,72);
[['1','who manages the files?','the warehouse, a service, or your own team?'],['2','which engines need them?','one or many? to read only, or to write too?']].forEach(([n,q,a],i)=>{const y=1160+i*165;
  ell(120,y-15,80,80,{strokeWidth:3});text(n,120,y+2,50);text(q,205,y,60,'start');text(a,205,y+62,44,'start',GREY);});
const gy=1880,s=0.47,head=gy-790*s;
person(170,gy,{s,mood:'unsure',look:1});person(1310,gy,{s,mood:'happy',look:-1});
cLabel('linh',170+75*s,gy-120*s);cLabel('an',1310+70*s,gy-200*s);
cBubble('so which name is right?',525,1550,{to:[200,head+6],size:46,maxW:330});
cBubble('skip the name. ask these two questions.',905,1755,{to:[1262,head+40],size:46,maxW:400});
signature();
