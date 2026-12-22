// size: 1500x2000
// out: comics/spark/images/1-08-lazy-until-asked.png
// kit: tools/comic-kit.js
// Reader gets: transformations only write down a plan; an action such as `collect()` makes spark run it.
cCaption('an asks for the cities of the long views. nothing happens until the last line.',130,{size:60});
frame(50,270,1400,420,'editor');
highlight(70,590,272,60);
lines(['long = rdd.filter(lambda r: r[1] >= 40)','cities = long.map(lambda r: r[0])','','cities.collect()'],80,420,40,70);
line(910,385,940,385);line(940,385,940,505);line(910,505,940,505);
text('transformations:',970,435,40,'start');text('only a plan',970,485,40,'start');
text('an action: run it now',560,630,40,'start');
arrow([[240,665],[250,730],[330,785]],{stroke:BLUE,strokeWidth:3.4});
text("['Hanoi', 'Da Nang', 'Hanoi']",750,815,48);
text('other actions: count(), first(), take(3)',750,890,42,'middle',GREY);
const gy=1900,s=0.55,head=gy-790*s;
person(250,gy,{s,look:1,mood:'unsure'});person(1230,gy,{s,look:-1,mood:'happy'});
cBubble('two lines, and it did no work?',390,1040,{to:[260,head],size:44,maxW:400});
cBubble('it waits to see the whole plan first.',1130,1040,{to:[1270,head-10],size:44,maxW:450});
cBubble('and collect() brings every row to the driver. small results only!',780,1330,{to:[1185,head+10],size:44,maxW:620});
cLabel('tuan',205,gy-200,{side:'left',size:40});cLabel('an',1275,gy-200);
signature();
