// size: 1500x2000
// out: comics/ai-agents/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the free course lets the reader build the same agent.
text('the end',W/2,420,130);
const gy=1100,s=0.5;
['linh','tuan','an','hoa','bao'].forEach((n,i)=>{const x=200+i*275;person(x,gy,{s,pose:'wave',mood:'happy'});text(n,x,gy+90,52);});
cCaption('build it yourself, one small exercise at a time',1360,{size:56,maxW:1400});
highlight(130,1475,1240,80);rect(110,1450,1280,130);
text('github.com/marks-mentorships/learn_ai_agents',W/2,1532,48);
cCaption('9 stages. the live checks use your own Anthropic key and a Snowflake account.',1680,{size:40,color:GREY});
signature();
