// size: 1500x2000
// out: comics/ai-agents/images/2-03-system-prompt.png
// kit: tools/comic-kit.js
// Reader gets: a system prompt sets the rules for the whole conversation, and code still cleans the reply.
cCaption('claude is chatty. an wants only SQL, so an sets the rules up front.',140,{size:64});
highlight(185,522,740,56);
frame(110,310,1280,410,'editor');
['SYSTEM = (','  "You are a Snowflake analyst. "','  "Reply with Snowflake SQL only. "','  "No markdown fences, no explanation."',')']
  .forEach((s,i)=>text(s,170,440+i*62,44,'start'));
text('before',385,830,48,'middle',GREY); rect(90,860,590,220,{stroke:GREY});
lines(['Sure! Here is a query that','counts the rows...'],130,945,42,60,'start',GREY);
text('after',1100,830,48); rect(820,860,560,220);
lines(['SELECT COUNT(*)','FROM RAW_ORDERS;'],870,945,46,66);
cWrap('it still slips now and then, so strip the fences in code too.',560,40).forEach((l,i)=>text(l,1100,1140+i*54,40,'middle',GREY));
const gy=1850,s=0.6,head=gy-790*s;
person(1180,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('an',1225,gy-190);
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('it goes in system=, not in the messages.',620,1430,{to:[1135,head+20],size:46,maxW:500});
signature();
