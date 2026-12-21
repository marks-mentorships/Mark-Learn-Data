// size: 1500x2000
// out: comics/analytics-stack/images/4-09-maturity.png
// kit: tools/comic-kit.js
// Reader gets: questions mature from reporting (what happened) to insights (joined sources) to predictions (what will happen), each step built on the one below.
cCaption('the questions grow up too: reporting, then insights, then predictions',170,{size:64});
// three rising steps
rect(60,1400,460,400);rect(520,1050,460,750);rect(980,700,460,1100);
// reporting
text('reporting',290,1475,56);
text('\u201chow many new users',290,1550,40,'middle',GREY);text('last week?\u201d',290,1600,40,'middle',GREY);
text('1,240',290,1730,90);
// insights
text('insights',750,1125,56);
rect(600,1170,300,70,{strokeWidth:2.6});text('churn data',750,1218,40);
text('+',750,1290,50);
rect(615,1315,270,70,{strokeWidth:2.6});text('CRM data',750,1363,40);
arrow([[750,1400],[752,1445],[750,1490]],{strokeWidth:2.6});
text('sales are chasing',750,1560,42);text('the wrong segment',750,1612,42);
// predictions
highlight(1070,725,280,70);
text('predictions',1210,775,56);
text('users with 7+ friends',1210,860,38);text('in their first 10 days',1210,908,38);
for(let i=0;i<10;i++)rect(1020+i*38,945,32,44,{strokeWidth:2});
text('day 1',1020,1035,38,'start',GREY);text('day 10',1400,1035,38,'end',GREY);
arrow([[1210,1065],[1212,1115],[1210,1165]],{strokeWidth:2.6});
text('tend to stay',1210,1240,56);
// an on the first step, pointing up
const gy=1400,s=0.5,head=gy-790*s;
person(150,gy,{s,pose:'point',mood:'happy',to:[470,1060]});
cLabel('an',200,gy-60);
cBubble('each step needs the one below it.',450,760,{to:[150,head],size:44,maxW:420});
signature();
