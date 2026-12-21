// size: 1500x2000
// out: comics/analytics-stack/images/4-08-arc-of-adoption.png
// kit: tools/comic-kit.js
// Reader gets: data use grows from ad-hoc queries to dashboards to self-service, and each step feeds a loop of more data, questions and requests.
cCaption('as more people use data, the work grows in three steps',170,{size:64});
// 1. ad-hoc queries
text('1. ad-hoc queries',90,410,54,'start');
text('one-off answer',90,470,44,'start',GREY);
rect(820,340,580,170);text('select count(*)',850,410,44,'start');text('from signups;',850,470,44,'start');
// 2. dashboards
text('2. dashboards',90,660,54,'start');
text('repeat questions, automated',90,720,44,'start',GREY);
frame(820,580,580,260,'browser');text('weekly product',850,710,40,'start',GREY);
[50,80,60,100,120].forEach((h,i)=>rect(1170+i*42,820-h,28,h,{strokeWidth:2.2}));
// 3. self-service
highlight(70,870,420,75);
text('3. self-service',90,925,54,'start');
text('explore on your own',90,990,46,'start');
text('only on shared definitions',90,1050,44,'start',GREY);
frame(820,880,580,290,'browser');
rect(845,970,170,60,{strokeWidth:2.4});text('region',930,1012,40);
rect(845,1060,170,60,{strokeWidth:2.4});text('month',930,1102,40);
[70,110,80,140,100].forEach((h,i)=>rect(1170+i*42,1150-h,28,h,{strokeWidth:2.2}));
// the loop
[[60,'more data'],[560,'more questions'],[1060,'more requests']].forEach(([x,t])=>{rect(x,1230,380,100);text(t,x+190,1295,46);});
arrow([[445,1280],[550,1280]]);arrow([[945,1280],[1050,1280]]);
arrow([[1250,1340],[1200,1430],[750,1460],[300,1430],[250,1345]],{stroke:BLUE,strokeWidth:3.4});
text('the loop feeds itself',750,1530,48);
const gy=1900,s=0.5;
person(200,gy,{s,pose:'rest',mood:'happy'});
cLabel('an',260,gy-130);
cBubble('self-service only works on shared definitions.',760,1730,{to:[250,1560],size:44,maxW:440});
signature();
