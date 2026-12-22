// size: 1500x2000
// out: comics/ai-agents/images/4-02-cortex-agents.png
// kit: tools/comic-kit.js
// Reader gets: a Cortex Agent is the same loop, but Snowflake runs it; you give it instructions, tools and a budget.
cCaption('snowflake can run the loop for you. that is a cortex agent.',130,{size:62});
text("an's agent",330,400,54);
[['claude',330,520],['run_sql',500,800],['read',160,800]].forEach(([t,x,y])=>{rect(x-115,y-50,230,100);text(t,x,y+16,46);});
arrow([[455,540],[530,620],[530,730]]);arrow([[380,815],[330,840],[290,815]]);arrow([[140,730],[140,620],[205,540]]);
text('the loop runs',330,940,40,'middle',GREY);text('in your python',330,995,40,'middle',GREY);
cyl(680,330,780,920);
text('cortex agent',1070,545,52);
rect(735,575,670,400);
text('PAYMENTS_AGENT',1070,635,46);text('example name',1070,685,38,'middle',GREY);
lines(['model: auto','instructions','tools','budget: 30 seconds, 16000 tokens'],760,755,38,60);
highlight(780,1025,580,70);text('plan, call tools, reflect',1070,1075,44);
arrow([[1340,1100],[1200,1140],[1000,1140],[800,1100]]);
text('snowflake',1070,1205,44);
text('you want full control: build it',W/2,1320,44);
text('data and roles already in snowflake: cortex agent',W/2,1380,44);
text('on a trial account it needs a credit card.',W/2,1440,38,'middle',GREY);
const gy=1890,s=0.5;
person(150,gy,{s,mood:'neutral',look:1});person(1280,gy,{s,mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('so why did you build one?',570,1585,{to:[215,1555],size:44,maxW:360});
cBubble('now i know what this one does inside.',880,1830,{to:[1210,1640],size:44,maxW:480});
cLabel('tuan',200,gy-170);cLabel('an',1322,gy-170);
signature();
