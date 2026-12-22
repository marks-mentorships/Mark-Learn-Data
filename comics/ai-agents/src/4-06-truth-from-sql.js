// size: 1500x2000
// out: comics/ai-agents/images/4-06-truth-from-sql.png
// kit: tools/comic-kit.js
// Reader gets: let a query compute the right answer; a number typed by hand goes stale when the data changes.
const tk=(x,y)=>{line(x-28,y-4,x-6,y+22,{strokeWidth:5});line(x-6,y+22,x+34,y-30,{strokeWidth:5});};
const xx=(x,y)=>{line(x-24,y-26,x+24,y+22,{strokeWidth:5});line(x+24,y-26,x-24,y+22,{strokeWidth:5});};

cCaption("each test needs the true answer. don't type it. let the data say it.",130,{size:60});
rect(60,300,1380,220);text('typed by hand',100,370,42,'start',GREY);text('"expected": 99',100,465,52,'start');xx(1340,410);
arrow([[300,535],[300,585],[300,640]]);text('one new order arrives',350,600,42,'start');
text('the agent says 100. the test says wrong.',750,720,46);
rect(60,780,1380,410);text('from SQL',100,850,42,'start',GREY);
highlight(90,1015,1010,135);
lines(['"question": "How many orders are in','  LEARN_SNOWFLAKE.RAW.RAW_ORDERS?",','"sql": "SELECT COUNT(*) FROM','  LEARN_SNOWFLAKE.RAW.RAW_ORDERS"'],100,920,44,70);
tk(1340,900);
arrow([[600,1200],[600,1230],[600,1270]]);
cyl(470,1275,260,250);text('snowflake',600,1440,42);
arrow([[745,1400],[850,1395],[960,1400]],{stroke:BLUE,strokeWidth:4});
text('expected 99',1150,1418,56);
text('the agent sees only the question.',1100,1510,38,'middle',GREY);
const gy=1900,s=0.55;
person(180,gy,{s,pose:'rest',mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('i know SQL. so i can write\nthe answer key.',840,1720,{to:[250,1570],size:46,maxW:700});
cLabel('an',235,gy-180);
signature();
