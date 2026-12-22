// size: 1500x2000
// out: comics/ai-agents/images/2-10-errors-are-results.png
// kit: tools/comic-kit.js
// Reader gets: send a failed query back to Claude as a result marked as an error, and it can fix itself.
cCaption('an asks about a table that does not exist.\nthe query fails, and the agent reads the error.',120,{size:60,maxW:1480});
const turn=(n,y)=>text('turn '+n,50,y,42,'start',GREY);
turn(1,320); text('SELECT COUNT(*) FROM ...RAW_ORDER',230,320,42,'start');
highlight(248,540,320,60);
rect(230,350,1110,265,{strokeWidth:2.8});
text('tool_result',260,395,38,'start',GREY);
lines(["Object 'LEARN_SNOWFLAKE.RAW.RAW_ORDER'",'does not exist or not authorized.','"is_error": True'],260,455,40,62);
arrow([[1350,500],[1440,590],[1420,700],[1300,735]],{stroke:BLUE,strokeWidth:3.6});
turn(2,750); text('SHOW TABLES IN SCHEMA LEARN_SNOWFLAKE.RAW',230,750,40,'start');
rect(230,780,1110,90,{strokeWidth:2.4}); text('RAW_CUSTOMERS, RAW_ORDERS, RAW_PAYMENTS',785,838,40);
turn(3,965); text('SELECT COUNT(*) FROM ...RAW_ORDERS',230,965,42,'start');
rect(230,995,220,90,{strokeWidth:2.4}); text('99',340,1055,46);
turn(4,1190); rect(230,1130,1220,100); text('RAW_ORDER does not exist; RAW_ORDERS has 99 rows.',840,1193,38);
const gy=1880,s=0.55,head=gy-790*s;
person(1250,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('an',1205,gy-170,{side:'left'});
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('don\'t hide the error. show it to claude.',620,1470,{to:[1200,head+20],size:48,maxW:480});
signature();
