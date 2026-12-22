// size: 1500x2000
// out: comics/snowflake/images/2-08-dynamic-table.png
// kit: tools/comic-kit.js
// Reader gets: a dynamic table is a SELECT with a freshness goal, and snowflake does the refreshing.
cCaption('often an only knows what the result should look like. snowflake can do the rest.',150,{size:60,maxW:1360});
highlight(146,403,475,56);
rect(80,310,1340,370,{strokeWidth:2.6});
lines(['CREATE DYNAMIC TABLE WORK.CUSTOMER_ORDER_COUNTS',"  TARGET_LAG = '1 hour'",'  WAREHOUSE = LEARN_WH','AS SELECT USER_ID, COUNT(*) AS ORDER_COUNT','   FROM RAW.RAW_ORDERS GROUP BY USER_ID;'],120,385,42,64);
rect(80,830,370,180); text('RAW_ORDERS',265,910,42); text('99 rows',265,975,42);
rect(720,830,700,180); text('CUSTOMER_ORDER_COUNTS',1070,910,42); text('62 rows',1070,975,42);
arrow([[465,930],[590,928],[705,930]],{stroke:BLUE,strokeWidth:4});
ell(585,855,100,100,{fill:'#fff',fillStyle:'solid'}); line(585,855,585,820,{strokeWidth:3}); line(585,855,612,865,{strokeWidth:3});
const gy=1920,s=0.5,head=gy-790*s;
person(270,gy,{s,mood:'unsure',look:1}); person(1130,gy,{s,mood:'happy',look:-1});
cLabel('linh',225,gy-200,{side:'left'}); cLabel('an',1175,gy-180);
cBubble('so it\u2019s never more than an hour old?',390,1210,{to:[280,head],size:46,maxW:460});
cBubble('that\u2019s the goal. each refresh wakes the warehouse, so i suspend my tests.',1050,1230,{to:[1125,head],size:44,maxW:540});
signature();
