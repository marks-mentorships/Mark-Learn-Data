// size: 1500x2000
// out: comics/ai-agents/images/1-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the chapter's five ideas: a model in a loop, context, tools through MCP, small steps, and checking plus limits.
text('chapter 1',W/2,125,44,'middle',GREY);
cCaption('what an learned',220,{size:80});
highlight(110,968,850,80);
['the agent is a model in a loop, with tools','it only knows what you tell it: prompt, rules, files','MCP is one plug for many tools','explore, plan, build, check: small steps','trust the checks, not the message']
  .forEach((t,i)=>{const y=420+i*150;ell(95,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.5});text(t,130,y,50,'start');});
const gy=1830,s=0.55,head=gy-790*s;
person(750,gy,{s,pose:'wave',mood:'happy'});
cBubble('but what happens inside that loop? i will build one.',1090,1215,{to:[775,head],size:46,maxW:520});
text('an',750,gy+90,56);
signature();
