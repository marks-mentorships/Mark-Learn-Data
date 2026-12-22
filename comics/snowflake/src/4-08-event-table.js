// size: 1500x2000
// out: comics/snowflake/images/4-08-event-table.png
// kit: tools/comic-kit.js
// Reader gets: python code in snowflake can write log lines to an event table you read with SQL, but only after you switch logging on.
cCaption("tuan's function misbehaves, and it says nothing. it needs a voice.",150,{size:60,maxW:1200});
const y0=frame(190,310,1120,190,'editor','python');
text('logger.info(f"sizing amount {amount}")',750,y0+75,42);
arrow([[750,510],[752,560],[750,610]],{stroke:BLUE,strokeWidth:3.6});
text('SNOWFLAKE.TELEMETRY.EVENTS',750,670,42);
const xs=[130,520,810,1370];
rect(130,695,1240,150); line(130,770,1370,770,{strokeWidth:2.4}); [520,810].forEach(x=>line(x,695,x,845,{strokeWidth:1.8,stroke:GREY}));
['RECORD_TYPE','SEVERITY','VALUE'].forEach((v,i)=>text(v,(xs[i]+xs[i+1])/2,747,38,'middle',GREY));
['LOG','INFO','sizing amount 1000'].forEach((v,i)=>text(v,(xs[i]+xs[i+1])/2,822,40));
text('simplified',1370,882,38,'end',GREY);
highlight(355,1056,388,54);
const y1=frame(190,906,1120,224,'editor');
lines(["ALTER FUNCTION WORK.LOG_ORDER_SIZE(NUMBER)","  SET LOG_LEVEL = INFO;"],240,y1+62,40,56);
const gy=1880,s=0.44,head=gy-790*s;
person(370,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1130,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('tuan',325,gy-200,{side:'left'}); cLabel('an',1175,gy-200);
cBubble('the table is empty!',390,1290,{to:[376,head],size:46,maxW:460});
cBubble('logging is off by default. turn it on, then wait a few seconds.',1060,1300,{to:[1125,head],size:44,maxW:580});
signature();
