// size: 1500x2000
// out: comics/ai-agents/images/1-05-rules-file.png
// kit: tools/comic-kit.js
// Reader gets: rules that never change go in one file, AGENTS.md, which the agent reads every time.
cCaption('an is tired of repeating the same rules. so they go in one file.',140,{size:62,maxW:1200});
const t=frame(80,300,1340,560,'editor','AGENTS.md');
highlight(110,t+400,820,60);
['# AGENTS.md','- Staging models: stg_<source>__<table>.sql, views only.','- Every model needs unique + not_null tests','on its primary key.','- Run dbt build --select <model>+','before saying you are done.','- Never run against the prod target.']
  .forEach((l,i)=>text(l,i===3||i===5?165:130,t+75+i*62,40,'start'));
arrow([[560,875],[575,905],[560,945]],{stroke:BLUE,strokeWidth:3.4});
rect(80,960,1060,190);text('what the agent can see',610,1020,46);
[[120,280,'your prompt'],[450,280,'AGENTS.md'],[780,320,'files you name']].forEach(([x,w,s])=>{rect(x,1050,w,76,{strokeWidth:2.4});text(s,x+w/2,1101,40);});
lines(['everything else','is a guess'],1295,1050,40,54,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(330,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1170,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('put my rule in: never touch prod.',400,1300,{to:[335,head],size:44,maxW:440});
cBubble('it reads this every time.',1100,1300,{to:[1165,head],size:44,maxW:380});
cLabel('tuan',390,gy-190);cLabel('an',1230,gy-190);
signature();
