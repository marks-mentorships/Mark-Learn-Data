// size: 1500x2000
// out: comics/ai-agents/images/2-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the chapter's five ideas: one call, tools have two halves, the round trip, the loop with stop reasons, errors as results.
text('chapter 2',W/2,125,44,'middle',GREY);
cCaption('what an learned',220,{size:80});
highlight(110,515,1010,80);
['one call: messages in, one reply out','claude asks for a tool. your code runs it.','the description decides which tool it picks','loop while stop_reason is tool_use, up to max_turns','send errors back as results']
  .forEach((t,i)=>{const y=420+i*150;ell(95,y-16,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.5});text(t,130,y,50,'start');});
const gy=1800,s=0.6,head=gy-790*s;
person(700,gy,{s,pose:'wave',mood:'happy',look:1});
person(1330,gy,{s,pose:'wave',mood:'happy',look:-1});
text('an',700,gy+90,56); text('bao',1330,gy+90,56);
cBubble('nice! can i try it?',1120,1180,{to:[1320,head],size:46,maxW:500});
cBubble('not yet...',350,1230,{to:[660,head+10],size:46,maxW:300,think:true});
signature();
