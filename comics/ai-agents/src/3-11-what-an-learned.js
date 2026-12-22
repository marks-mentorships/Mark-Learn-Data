// size: 1500x2000
// out: comics/ai-agents/images/3-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the chapter's five ideas: prompts are requests, stack guards, the role is the wall, budget and approval, guards live in the server.
text('chapter 3',W/2,125,44,'middle',GREY);
cCaption('what an learned',220,{size:80});
highlight(110,515,700,80);
['a prompt asks. a guard holds.','the read-only role is the wall','limit time, tokens and turns','ask a person before the queries that matter','keep the guards in the server, not in the app']
  .forEach((t,i)=>{const y=420+i*150;ell(95,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.5});text(t,130,y,50,'start');});
const gy=1870,s=0.58,head=gy-790*s;
person(400,gy,{s,mood:'neutral',look:1});
person(1110,gy,{s,pose:'think',mood:'neutral',look:-1});
cBubble('it is safe. but is it right?',400,1195,{to:[400,head],size:46,maxW:400});
cBubble('good question. how would i know?',1080,1195,{to:[1110,head],size:46,maxW:440,think:true});
text('linh',400,gy+72,52);text('an',1110,gy+72,52);
signature();
