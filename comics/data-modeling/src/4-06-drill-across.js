// size: 1500x2000
// out: comics/data-modeling/images/4-06-drill-across.png
// kit: tools/comic-kit.js
// Reader gets: to compare two facts, sum each one to the same grain first, then join the two results with a FULL JOIN.
cCaption('linh wants bookings and tickets\nside by side. an never joins\nthe two facts directly.',120,{size:60,maxW:1200});
[[80,'bookings,'],[820,'tickets,']].forEach(([x,n])=>{rect(x,340,600,150);text(n+' one row per city',x+300,405,44);text('june 2020',x+300,462,38,'middle',GREY);});
arrow([[280,500],[300,570],[405,608]]);arrow([[1220,500],[1200,570],[1090,608]]);
text('FULL JOIN t USING (city_name)',750,625,44);
ell(536,610,244,80,{stroke:BLUE,strokeWidth:3.4,roughness:0.6});
highlight(68,1102,884,62);
rect(80,690,860,480);line(80,760,940,760,{strokeWidth:2.4});
text('city_name',100,738,40,'start',GREY);text('bookings',700,738,40,'end',GREY);text('tickets',915,738,40,'end',GREY);
[['Da Lat',12,2],['Da Nang',6,1],['Hanoi',16,1],['Ho Chi Minh City',6,4],['Hoi An',14,2],['Singapore',0,2]].forEach(([c,b,t],i)=>{const y=815+i*66;
  text(c,100,y,42,'start');text(String(b),700,y,42,'end');text(String(t),915,y,42,'end');});
lines(cWrap('tickets, but no bookings. a LEFT JOIN from the bookings would lose it',440,40),990,975,40,54);
arrow([[985,1125],[965,1132],[950,1134]],{strokeWidth:2.8});
lines(['missing side:','coalesce(b.bookings, 0)'],990,1215,40,54,'start',GREY);
const gy=1880,s=0.5,head=gy-790*s;
person(190,gy,{s,mood:'happy',look:1});
person(1310,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('ho chi minh city: 6 bookings, 4 tickets. why?',480,1330,{to:[205,head-6],size:46,maxW:600});
cBubble('now that is a good question.',950,1650,{to:[1255,head+30],size:46,maxW:400});
cLabel('linh',190+75*s,gy-200*s);cLabel('an',1310-75*s,gy-200*s,{side:'left'});
signature();
