// size: 1500x2000
// out: comics/index-vs-partition/images/1-01-it-works.png
// kit: tools/comic-kit.js
// kit: comics/index-vs-partition/kit.js
// Reader gets: without an index the database reads the whole table (a full scan) to find the bookings of one guest; with an index it reads a few pages.
cCaption('each guest who opens \u201cmy bookings\u201d makes\nPostgres read the whole table.',150,{size:62,maxW:1420});
// a wall of tiny drawers: one drawer is one page of the table. 13 stay black after the index
const wall=(x,y,black)=>{rect(x,y,600,570,{strokeWidth:3});for(let i=0;i<252;i++){const cx=x+16+(i%14)*41,cy=y+16+Math.floor(i/14)*30.3,on=!black||black.includes(i);
  rect(cx,cy,33,22,on?{strokeWidth:1.6,roughness:0.6,fill:INK,fillStyle:'solid'}:{strokeWidth:1.6,roughness:0.6,stroke:GREY});}};
text('before',360,400,50);text('after tuan adds an index',1140,400,50);
wall(60,450);wall(840,450,[3,4,5,37,62,88,101,129,144,170,193,216,240]);
arrow([[680,735],[720,725],[755,725],[822,735]],{strokeWidth:4});
text('reads 147,800 pages',360,1095,52);
highlight(935,1045,410,72);text('reads 13 pages',1140,1095,52);
rect(290,1160,920,90,{strokeWidth:3});text('CREATE INDEX ON bookings (user_id);',750,1220,46);
text('one box is one page of 8 KB. 13 = 3 of the index and 10 of the table.',750,1312,38,'middle',GREY);
text('most pages are not drawn. measured on one laptop, 10 million made-up bookings',750,1364,38,'middle',GREY);
const gy=1880,s=0.52,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});person(1060,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('see? slow means index.',680,1555,{to:[365,head+10],size:48,maxW:330});
cBubble('always?',770,1800,{to:[1010,head+90],size:48,maxW:300});
text('tuan, engineer',330,1945,44);text('an, analyst',1060,1945,44);
signature();
