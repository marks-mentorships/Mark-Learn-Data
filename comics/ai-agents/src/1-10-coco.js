// size: 1500x2000
// out: comics/ai-agents/images/1-10-coco.png
// kit: tools/comic-kit.js
// Reader gets: Snowflake has its own coding agent, CoCo (Cortex Code); it runs as your role and needs the same habits.
cCaption('snowflake has a coding agent too: cortex code. its docs now call it coco.',140,{size:60,maxW:1300});
[['side panel in','snowsight'],['coco mode in','snowsight'],['coco','desktop'],['cortex','(terminal)']].forEach((l,i)=>{const x=40+i*365;
  rect(x,310,325,150,{strokeWidth:2.8});lines(l,x+162,375,40,52,'middle');
  arrow([[x+162,470],[(x+162+750)/2,520],[660+i*60,580]],{strokeWidth:2.6});});
rect(600,590,300,120);text('CoCo',750,672,56);
arrow([[750,720],[746,805],[750,890]]);
rect(650,780,200,44,{fill:'#fff',fillStyle:'solid'});
highlight(880,772,350,62);text('your active role',890,818,44,'start');
cyl(610,900,280,230);text('snowflake',750,1040,46);
['rules file: AGENTS.md','read the diff','check the numbers'].forEach((s,i)=>{const y=930+i*75;
  line(50,y-14,66,y+2,{strokeWidth:5});line(66,y+2,100,y-34,{strokeWidth:5});text(s,120,y,40,'start');});
lines(cWrap('on a trial account, ai features need a credit card first.',480,40),1190,950,40,54,'middle',GREY);
const gy=1875,s=0.5,head=gy-790*s;
person(240,gy,{s,pose:'wave',mood:'neutral',look:1});
person(1220,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('so this one can see everything?',310,1280,{to:[245,head],size:44,maxW:360});
cBubble('only what my role can see. same habits as before.',1030,1280,{to:[1215,head],size:44,maxW:600});
cLabel('hoa',300,gy-190);cLabel('an',1160,gy-190,{side:'left'});
signature();
