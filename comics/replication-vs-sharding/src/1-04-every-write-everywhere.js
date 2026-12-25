// size: 1500x2000
// out: comics/replication-vs-sharding/images/1-04-every-write-everywhere.png
// kit: tools/comic-kit.js
// kit: comics/replication-vs-sharding/kit.js
// Reader gets: copies scale reads, not writes. Every copy has to write every change too, and every copy needs room for all the data.
cCaption('then the app grows, and so do the changes.\nevery copy writes and stores them all.',150,{size:62,maxW:1400});
const base=1090,s=34,g=6,st=s+g,yF=base-8*st-3,names=['main','copy 1','copy 2'];
[[60,[[10,0],[10,30],[10,30]]],[780,[[40,0],[40,0],[40,0]]]].forEach(([x0,ts])=>ts.forEach(([b,w],i)=>{const x=x0+i*225;
  rvTower(x,base,b,w,{cols:5,s,gap:g});
  rvBook(x,base+25,194,180,{title:names[i],size:42,depth:8,ring:60});
  lines(['all 400','bookings'],x+103,base+138,38,46,'middle');}));
line(740,400,740,1310,{strokeWidth:2.4,stroke:GREY,strokeLineDash:[14,14],disableMultiStroke:true});
text('on monday',385,430,54);
rvSlip(62,475,34,false);text('60 questions, shared',125,506,44,'start');
highlight(116,528,572,52);rvSlip(62,535,34,true);text('10 changes, written 3 times',125,566,44,'start');
text('what if 40 changes come?',1105,430,54);
rvTower(850,650,0,60,{cols:15,s:28,gap:6});
text('60 questions find no place',1105,712,44);
line(30,yF,715,yF,{strokeWidth:4,stroke:BLUE,strokeLineDash:[18,12],disableMultiStroke:true});
line(765,yF,1450,yF,{strokeWidth:4,stroke:BLUE,strokeLineDash:[18,12],disableMultiStroke:true});
text('full: 40',42,yF-22,42,'start');
const gy=1890,p=0.6,head=gy-790*p;
person(190,gy,{s:p,look:1,mood:'unsure'});person(1310,gy,{s:p,look:-1});
cBubble('so we need a third copy?',500,1465,{to:[205,head-6],size:46,maxW:340});
cBubble('no. it would be\nfull of changes too.',800,1725,{to:[1262,head+40],size:46,maxW:600});
cLabel('linh',240,gy-110);cLabel('tuan',1262,gy-50,{side:'left'});
signature();
