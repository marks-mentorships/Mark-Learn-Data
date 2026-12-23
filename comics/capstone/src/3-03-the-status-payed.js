// size: 1500x2000
// out: comics/capstone/images/3-03-the-status-payed.png
// kit: tools/comic-kit.js
// Reader gets: dbt build stops at a failed test before it builds what depends on it, while dbt run builds everything and tests nothing.
cCaption('suppose the app sends booking 44 with the status payed',140,{size:60,maxW:1100});
rect(580,280,340,86);text('44, payed',750,338,50);
arrow([[620,372],[500,400],[390,440]]);arrow([[880,372],[1000,400],[1110,440]]);
text('dbt build',370,495,52);text('dbt run',1130,495,52);
line(750,420,750,1110,{stroke:GREY,strokeWidth:2});
[370,1130].forEach(x=>{rect(x-200,530,400,86);text('fct_bookings',x,588,44);});
// left: closed gate
arrow([[370,622],[368,650],[370,672]]);
rect(150,680,30,110);rect(560,680,30,110);[705,755].forEach(y=>line(180,y,560,y,{strokeWidth:6}));
rect(275,700,190,62,{fill:'#fff',fillStyle:'solid'});text('FAIL 1',370,747,44);
rect(80,830,580,250);text('mart_daily_revenue',370,890,44);text('SKIP',370,955,52);
text('still 18,756.02,',370,1005,40);text('from the last good build',370,1048,40);
// right: no gate
arrow([[1130,622],[1127,720],[1130,822]]);
highlight(1010,918,240,68);
rect(840,830,580,250);text('mart_daily_revenue',1130,890,44);text('18,511.76',1130,968,52);
text('Completed successfully',1130,1035,40);
text('missing: 244.26',750,1150,48);
text('first week loaded',750,1210,40,'middle',GREY);
const gy=1880,s=0.45,head=gy-790*s;
person(250,gy,{s,mood:'unsure',look:1});person(1100,gy,{s,mood:'neutral',look:-1});
text('an',250,gy+75,46);text('tuan',1100,gy+75,46);
cBubble('the second one says successfully.',340,1310,{to:[252,head],size:44,maxW:440});
cBubble('it built. nobody asked if it was right.',1080,1335,{to:[1098,head],size:42,maxW:520});
signature();
