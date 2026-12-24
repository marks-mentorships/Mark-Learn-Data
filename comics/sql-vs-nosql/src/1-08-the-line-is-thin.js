// size: 1500x2000
// out: comics/sql-vs-nosql/images/1-08-the-line-is-thin.png
// kit: tools/comic-kit.js
// kit: comics/sql-vs-nosql/kit.js
// Reader gets: the line between SQL and NoSQL is thin: Postgres keeps JSON in a column, and MongoDB has transactions over several documents. "NoSQL has no transactions" is out of date.
cCaption('the line between SQL and NoSQL is thin.\neach side can do a bit of the other.',130,{size:62,maxW:1400});
can(60,330,620,820,120);can(820,330,620,820,120);
line(750,330,750,1150,{strokeWidth:2,strokeLineDash:[14,12],roughness:0.6});
text('Postgres',370,502,54);text('MongoDB',1130,502,54);
text('a SQL database',370,568,40);text('a document store',1130,568,40);
// a document inside a table
text('listings',95,618,44,'start');
rect(90,645,560,330,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});line(90,710,650,710,{strokeWidth:2.4});line(185,645,185,975,{strokeWidth:1.6,stroke:GREY});
text('id',165,690,42,'end',GREY);text('extra',205,690,42,'start',GREY);
text('2',165,855,44,'end');
paper(215,735,405,215,{fold:50});lines(['{ "has_pool": true,','  "floor": 3 }'],235,825,40,66);
text('JSON in a column',370,1045,46);
// several documents inside one transaction
rect(850,585,560,390,{strokeWidth:3,strokeLineDash:[16,12],roughness:0.6});
[2,3,5,14,376,382,387].forEach((d,i)=>{const k=i>3?i+1:i,x=876+(k%4)*133,yy=k<4?612:795;paper(x,yy,112,150,{fold:26,sw:2.8});text(String(d),x+50,yy+72,42);line(x+16,yy+108,x+94,yy+104,{strokeWidth:4});});
text('...',930,885,60);
highlight(880,1003,500,62);
text('all 28 change, or none',1130,1047,46);
text('made-up fields',370,1210,40,'middle',GREY);
text('this is a transaction',1130,1210,46);
const gy=1870,s=0.58,head=gy-790*s;
person(170,gy,{s,mood:'unsure',look:1});
person(1310,gy,{s,mood:'happy',look:-1});
cBubble('but NoSQL has\nno transactions, right?',680,1375,{to:[232,head+55],size:46,maxW:560});
cBubble('that is out of date. but check the one you want to use.',760,1700,{to:[1240,head+100],size:46,maxW:480});
cLabel('linh',170+65*s,gy-160*s);cLabel('tuan',1310-65*s,gy-120*s,{side:'left'});
signature();
