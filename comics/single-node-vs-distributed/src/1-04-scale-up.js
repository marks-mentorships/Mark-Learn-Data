// size: 1500x2000
// out: comics/single-node-vs-distributed/images/1-04-scale-up.png
// kit: tools/comic-kit.js
// kit: comics/single-node-vs-distributed/kit.js
// Reader gets: to scale up is to give one machine more cores, memory or disk. The code stays the same, but 8 cores are usually not 8 times faster.
cCaption('too slow? first put more workers at one desk.',130,{size:64,maxW:1100});
text('one heavy question, with 1 core and with 8',100,330,48,'start');
snvPaper(200,602,130,34,2);snvPaper(205,564,130,34,-3);
snvCore(360,620,1.05,'unsure');snvDesk(100,620,420,240,{drawers:2});
text('SET threads = 1;',110,925,44,'start');text('1.2 s',110,1010,76,'start');
arrow([[600,740],[690,830],[700,1000]],{strokeWidth:5,stroke:BLUE});
text('scale up',735,900,60,'start');lines(['a bigger machine:','more cores,','memory, disk'],735,958,44,53);
[0,1,2,3,4,5,6,7].forEach(i=>snvCore(140+i*133,1290,0.92));
snvDesk(60,1290,1100,260,{drawers:2});
text('SET threads = 8;',110,1625,44,'start');
highlight(98,1655,262,84);text('0.26 s',110,1720,76,'start');
text('about 5 times faster, not 8',430,1712,54,'start');
person(1330,1550,{s:0.66,mood:'happy',look:-1});
cBubble('the same SQL, only more cores. no new system.',1130,590,{to:[1326,1018],size:50,maxW:430});
text('tuan, engineer',1320,1625,44);
text('measured on one laptop, 10 million made-up bookings',W/2,1830,38,'middle',GREY);
signature();
