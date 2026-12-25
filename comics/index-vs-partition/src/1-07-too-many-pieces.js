// size: 1500x2000
// out: comics/index-vs-partition/images/1-07-too-many-pieces.png
// kit: tools/comic-kit.js
// kit: comics/index-vs-partition/kit.js
// Reader gets: cut by guest and you get a heap of tiny pieces, and BigQuery stops at 10,000 partitions in a table: cut by something people filter on, and keep each piece big.
cCaption('hoa wants one drawer for each guest.\nthat is a heap of tiny drawers.',150,{size:64,maxW:1440});
text('cut by guest: 81 drawers, 1 to 12 bookings in each',70,360,46,'start');
const n81=[4,5,7,6,6,9,7,7,6,11,11,7,6,5,3,7,8,7,12,6,2,7,7,4,6,3,7,3,2,1,11,5,8,11,3,7,3,5,8,2,2,7,6,6,7,2,5,8,6,4,5,5,4,2,6,1,3,4,5,2,3,4,2,5,2,1,2,2,2,2,2,2,1,3,2,2,2,2,6,3,6];
n81.forEach((v,i)=>{const x=70+(i%14)*98,y=400+Math.floor(i/14)*84;rect(x,y,82,64,{strokeWidth:2.4,roughness:1.1});text(String(v),x+41,y+46,40);});
text('cut by month: 8 drawers, 12 to 79 bookings in each',70,1000,46,'start');
[['nov',12],['dec',30],['jan',44],['feb',57],['mar',79],['apr',65],['may',59],['jun',54]].forEach(([m,v],i)=>{const x=70+i*171.5;
  drawer(x,1035,156,150,{label:m+'\n'+v,size:46});});
highlight(215,1212,1070,74);text('BigQuery stops at 10,000 drawers in one table',750,1265,48);
text('by day, 10,000 drawers are enough for 27 years',750,1328,40);
const gy=1890,s=0.52,head=gy-790*s;
person(210,gy,{s,mood:'unsure',look:1});person(1240,gy-10,{s,mood:'happy',look:-1});
cBubble('but i always ask about one guest.',590,1515,{to:[245,head+15],size:46,maxW:440});
cBubble('cut into big drawers. then sort inside.',900,1790,{to:[1195,head+40],size:46,maxW:420});
text('hoa, marketing',210,1955,44);cLabel('tuan',1275,1770);
signature();
