// size: 1500x2000
// out: comics/sql-vs-nosql/images/1-07-four-kinds.png
// kit: tools/comic-kit.js
// kit: comics/sql-vs-nosql/kit.js
// Reader gets: NoSQL is a family, not one thing: a document store, a key-value store, a wide-column store and a graph database keep data in four different shapes.
cCaption('a document store is only one kind of NoSQL.\nthere are three other common kinds.',130,{size:60,maxW:1400});
const strip=(i,name,ls)=>{const y=310+i*385;rect(60,y,1380,365,{strokeWidth:3.2});text(name,90,y+85,54,'start');lines(ls,90,y+150,42,56);return y;};
highlight(80,350,255,72);
let y=strip(0,'document',['one id,','one whole sheet']);
paper(500,y+35,890,295,{fold:60});
lines(['{ "_id": 44,','  "guest": { ... },  "home": { ... },','  "payments": [ ... ],','  "review": { ... } }'],535,y+100,44,64);
y=strip(1,'key-value',['one key,','one value']);
rect(500,y+110,300,130,{strokeWidth:3.4});text('session:5',650,y+190,48);
arrow([[815,y+175],[860,y+168],[905,y+175]],{strokeWidth:4});
rect(920,y+110,470,130,{strokeWidth:3.4});text('Jia Koh, logged in',1155,y+190,48);
text('a made-up login',1390,y+310,40,'end',GREY);
y=strip(2,'wide-column',['a row can have','its own columns']);
[['44',[['booked','01-04 10:30'],['confirmed','01-04 11:30'],['checked_in','01-14 17:47']]],['45',[['booked','01-08 17:47'],['cancelled','01-09 07:47']]]].forEach(([id,cs],r)=>{const yy=y+30+r*135;
  text(id,472,yy+72,46);cs.forEach(([a,b],k)=>{const x=520+k*266;rect(x,yy,258,118,{strokeWidth:2.8});text(a,x+129,yy+48,38);text(b,x+129,yy+98,38);});});
text('...',1350,y+100,54);
text('not the column store of a warehouse: here a row stays together',1390,y+335,40,'end',GREY);
y=strip(3,'graph',['things, and the','lines between','them']);
const J=[545,y+182],A=[890,y+85],B=[890,y+280],T=[1272,y+85],K=[1272,y+280];
[[J,A],[J,B],[A,T],[A,K],[B,T],[B,K]].forEach(([p,q])=>line(p[0],p[1],q[0],q[1],{strokeWidth:3.4}));
[[J,'Jia Koh',210],[T,'Trang Phan',290],[K,'Seoyeon Kim',300]].forEach(([p,n,w])=>{ell(p[0],p[1],w,96,{fill:'#fff',fillStyle:'solid'});text(n,p[0],p[1]+14,38);});
[[A,'Lake View Studio'],[B,'Flower Valley Home']].forEach(([p,n])=>{rect(p[0]-207,p[1]-42,414,84,{fill:'#fff',fillStyle:'solid'});text(n,p[0],p[1]+14,40);});
text('booked',735,y+196,40);
signature();
