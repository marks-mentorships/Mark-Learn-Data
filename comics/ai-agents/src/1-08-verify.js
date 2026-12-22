// size: 1500x2000
// out: comics/ai-agents/images/1-08-verify.png
// kit: tools/comic-kit.js
// Reader gets: the agent sounds sure even when it is wrong; a count against a distinct count shows the bad join.
cCaption('the agent says it is done. it sounds very sure.',140,{size:62,maxW:1200});
const t1=frame(80,270,1340,190,'terminal');text('Done! fct_orders is fixed and all looks good.',130,t1+75,44,'start');
const t2=frame(80,500,1340,460,'editor','fan-out check');
lines(['select count(*), count(distinct order_id)',"from {{ ref('fct_orders') }};"],130,t2+65,42,56);
highlight(160,t2+270,780,66);
rect(130,t2+185,850,165,{strokeWidth:2.8});line(130,t2+260,980,t2+260,{strokeWidth:2.4});line(410,t2+185,410,t2+350,{strokeWidth:1.8,stroke:GREY});
text('count(*)',270,t2+237,40,'middle',GREY);text('count(distinct order_id)',695,t2+237,40,'middle',GREY);
text('1204',270,t2+320,48);text('1180',695,t2+320,48);
lines(['24 rows too many:','a bad join'],1200,t2+260,40,54,'middle',GREY);
const gy=1870,s=0.57,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
person(1150,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('great, it says it is done!',390,1190,{to:[335,head],size:46,maxW:420});
cBubble('1,204 rows for 1,180 orders. not done.',1100,1180,{to:[1145,head],size:46,maxW:460});
cLabel('linh',390,gy-200);cLabel('an',1090,gy-200,{side:'left'});
signature();
