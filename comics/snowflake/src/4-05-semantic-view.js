// size: 1500x2000
// out: comics/snowflake/images/4-05-semantic-view.png
// kit: tools/comic-kit.js
// Reader gets: a semantic view writes down what the columns and metrics mean, so a question in plain words becomes one agreed SQL query.
const cy0=cCaption('hoa and bao once had two numbers for one word. this time the meaning is stored in snowflake.',140,{size:60,maxW:1250});
rect(250,cy0+8,1000,80);
text('how many orders were completed in 2018?',750,cy0+62,42);
highlight(408,562,635,60);
rect(220,440,1060,310,{strokeWidth:3});
text('WORK.ORDERS_SV',750,505,46); line(220,530,1280,530,{strokeWidth:2});
text('metric',260,605,40,'start',GREY); text('order_count = COUNT(order_id)',420,605,40,'start');
text('dimension',260,665,40,'start',GREY); text('order_status (also called state, stage)',470,665,40,'start');
text('dimension',260,725,40,'start',GREY); text('order_date',470,725,40,'start');
// question to analyst to SQL to warehouse to 67
arrow([[250,cy0+48],[120,480],[90,700],[150,870]]);
rect(80,880,380,110); text('cortex analyst',270,948,42);
arrow([[300,880],[310,820],[360,760]],{strokeWidth:2.4}); text('reads the card',350,830,38,'start',GREY);
arrow([[465,935],[520,930],[580,935]]);
rect(590,870,140,150); text('SQL',660,960,44);
arrow([[735,935],[790,930],[850,935]]);
cyl(860,860,160,170); text('warehouse',940,1070,38);
arrow([[1030,935],[1120,930],[1220,935]],{stroke:BLUE,strokeWidth:3.6});
text('67',1310,965,90);
text('read along in the course',300,1085,38,'middle',GREY);
const gy=1880,s=0.48,head=gy-790*s;
person(260,gy,{s,pose:'rest',mood:'happy',look:1});
person(660,gy,{s,pose:'think',mood:'unsure',look:1});
person(1220,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('hoa',215,gy-200,{side:'left'}); cLabel('bao',705,gy-200); cLabel('an',1265,gy-200);
cBubble('so hoa and i get the same answer?',500,1275,{to:[658,head],size:44,maxW:440});
cBubble('yes. order_count is defined once, right here.',1120,1270,{to:[1215,head],size:44,maxW:440});
signature();
