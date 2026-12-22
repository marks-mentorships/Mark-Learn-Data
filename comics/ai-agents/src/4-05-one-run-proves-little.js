// size: 1500x2000
// out: comics/ai-agents/images/4-05-one-run-proves-little.png
// kit: tools/comic-kit.js
// Reader gets: the same question can come out differently each time, so one good answer is not proof; an eval asks many questions.
cCaption("back to an's own agent. it was right yesterday. is it right today?",130,{size:62});
rect(250,300,1000,110);text('How many orders are completed?',750,372,50);
[[50,'run 1',"STATUS = 'completed'",['There are 67','completed orders.']],[780,'run 2',"STATUS LIKE 'compl%'",['67 completed','orders']]].forEach(([x,n,q,a])=>{
  rect(x,490,670,330);text(n,x+335,555,44,'middle',GREY);text(q,x+335,640,48);lines(a,x+335,725,46,60,'middle');});
arrow([[560,420],[450,450],[385,485]]);arrow([[940,420],[1050,450],[1115,485]]);
text('both right, both different.',750,895,44,'middle',GREY);
arrow([[750,915],[750,945],[750,975]]);
rect(200,990,1100,310);text('eval',750,1050,48);
[['cases',420],['grader',750],['runner',1080]].forEach(([t,x])=>{rect(x-115,1080,230,90);text(t,x,1140,44);});
highlight(645,1210,210,68);text('5 of 6',750,1265,60);
const gy=1890,s=0.52;
person(150,gy,{s,mood:'happy',look:1});person(1280,gy,{s,mood:'unsure',look:-1});
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('it worked. ship it!',540,1530,{to:[220,1540],size:46,maxW:260});
cBubble('that is one question, on one day.',800,1795,{to:[1220,1610],size:46,maxW:530});
cLabel('linh',200,gy-170);cLabel('an',1322,gy-170);
signature();
