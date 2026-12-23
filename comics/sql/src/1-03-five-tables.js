// size: 1500x2000
// out: comics/sql/images/1-03-five-tables.png
// kit: tools/comic-kit.js
// Reader gets: the data sits in five tables, and an id stored in one table points to a row in another.
cCaption('tuan makes a small copy of the app\u2019s data: five tables that point at each other.',125,{size:60,maxW:1340});
add(document.createElementNS('http://www.w3.org/2000/svg','g'));const before=svg.childNodes.length;
const bx=(x,y,n,r)=>{rect(x,y,300,130,{strokeWidth:3});text(n,x+150,y+58,48);text(r,x+150,y+108,38,'middle',GREY);};
bx(80,320,'users','40 rows');bx(600,320,'bookings','240 rows');bx(1120,320,'payments','321 rows');
bx(600,540,'listings','24 rows');bx(1120,540,'cities','8 rows');
arrow([[595,385],[490,383],[388,385]]);
arrow([[1115,385],[1010,383],[908,385]]);
arrow([[750,455],[752,495],[750,535]]);
arrow([[905,605],[1010,603],[1112,605]]);
highlight(540,725,420,320);
rect(540,725,420,320,{strokeWidth:3});line(540,800,960,800,{strokeWidth:2.4});
text('bookings',750,778,44);
lines(['id 44','user_id 5','listing_id 2'],580,870,44,70,'start');
lines(['primary key:','names one row'],60,790,40,50,'start');
line(345,800,565,856,{strokeWidth:2.4});
lines(['foreign key: an id','from another table'],60,940,40,50,'start');
line(430,940,565,930,{strokeWidth:2.4});
const card=(x,t,a,b)=>{rect(x,1120,380,200,{strokeWidth:3});line(x,1185,x+380,1185,{strokeWidth:2.4});text(t,x+190,1165,42);text(a,x+190,1240,42);text(b,x+190,1295,42);};
card(200,'users','id 5','Emma Wilson');card(920,'listings','id 2','Lakeside Room');
arrow([[575,940],[470,1000],[400,1112]],{stroke:BLUE,strokeWidth:4});
arrow([[855,990],[1030,1020],[1100,1112]]);
[...svg.childNodes].slice(before).forEach(n=>n.setAttribute('transform','translate(0,-70)'));
const gy=1890,s=0.46,head=gy-790*s;
person(130,gy,{s,mood:'neutral',look:1});
person(1370,gy,{s,mood:'happy',look:-1});
cLabel('tuan',165,gy-220*s);
cLabel('an',1335,gy-220*s,{side:'left'});
cBubble('small enough to check every answer by hand.',485,1430,{to:[165,head],size:44,maxW:420});
cBubble('row 44! user 5 booked listing 2.',1045,1430,{to:[1340,head],size:44,maxW:420});
signature();
