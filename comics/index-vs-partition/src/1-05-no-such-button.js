// size: 1500x2000
// out: comics/index-vs-partition/images/1-05-no-such-button.png
// kit: tools/comic-kit.js
// kit: comics/index-vs-partition/kit.js
// Reader gets: a normal Snowflake table comes without an index: it is already cut into blocks (micro-partitions), knows the smallest and largest value in each, and skips the blocks that cannot match (pruning).
cCaption('an wants the same index in the warehouse.\na normal Snowflake table comes without one.',150,{size:60,maxW:1480});
cyl(50,330,930,1240,{curveFitting:1,roughness:0.8}); // a lid this wide needs an exact oval, or it misses the walls
text('bookings, in Snowflake',515,625,46);
cabinet(85,665,860,760,2,4,{open:[3],hl:3,gap:26,size:42,labels:['nov 5\nto jan 11','jan 13\nto feb 9','feb 9\nto mar 2','mar 4\nto mar 23','mar 23\nto apr 13','apr 14\nto may 9','may 9\nto jun 2','jun 2\nto jun 29']});
const gy=1620,s=0.72,head=gy-790*s;
person(1240,gy,{s,mood:'happy',look:-1});
cBubble('february 10? only one label fits.',1235,650,{to:[1240,head-8],size:42,maxW:280});
cLabel('an',1240+60*s,gy-330*s);
text('each label: the first and last date inside. Snowflake writes it itself.',750,1690,42);
text('here 50 bookings a drawer. a real one: 50 to 500 MB, before compression.',750,1770,38,'middle',GREY);
text('the Enterprise edition can add an index, to find a few rows.',750,1830,38,'middle',GREY);
signature();
