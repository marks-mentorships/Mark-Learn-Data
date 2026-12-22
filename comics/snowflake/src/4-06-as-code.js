// size: 1500x2000
// out: comics/snowflake/images/4-06-as-code.png
// kit: tools/comic-kit.js
// Reader gets: with a DCM project you write what should exist, look at a plan of the changes, and only then deploy.
cCaption('an has clicked and typed for weeks. could all of it be built again?',150,{size:60,maxW:1200});
const y0=frame(160,310,1180,280,'editor');
lines(["DEFINE WAREHOUSE LEARN_WH_DEMO WITH","  warehouse_size = 'X-SMALL'","  auto_suspend = 60;"],220,y0+68,42,60);
arrow([[390,605],[392,625],[390,655]]);
rect(80,670,620,330); rect(800,670,620,330);
text('1  plan',390,740,52); text('2  deploy',1110,740,52);
text('snow dcm plan --target dev',390,825,40); text('snow dcm deploy --target dev',1110,825,40);
text('lists CREATE, ALTER, DROP.',390,900,38,'middle',GREY);
highlight(235,922,310,52); text('changes nothing',390,960,40);
text('makes the changes',1110,930,40);
arrow([[710,835],[750,830],[790,835]]);
text('read along in the course',W/2,1070,38,'middle',GREY);
const gy=1880,s=0.5,head=gy-790*s;
person(370,gy,{s,pose:'rest',mood:'happy',look:1});
person(1130,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('tuan',325,gy-200,{side:'left'}); cLabel('an',1175,gy-200);
cBubble('like a code review, but for the warehouse.',420,1245,{to:[376,head],size:46,maxW:460});
cBubble('yes. i see a surprise DROP before it happens.',1080,1245,{to:[1125,head],size:46,maxW:480});
signature();
