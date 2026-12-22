// size: 1500x2000
// out: comics/ai-agents/images/1-02-model-in-a-loop.png
// kit: tools/comic-kit.js
// Reader gets: a chat model answers once; an agent is a model in a loop that uses tools until the task is done.
cCaption('a chat model answers a message. the agent is a model in a loop.',150,{size:62,maxW:1200});
text('chat',80,370,52,'start',GREY);
text('message',310,480,44);arrow([[420,465],[500,460],[580,465]]);
rect(595,390,280,150);text('claude',735,483,56);
arrow([[890,465],[970,460],[1050,465]]);text('reply',1140,480,44);
line(60,600,1440,600,{strokeWidth:1.6,stroke:GREY});
text('agent',80,670,52,'start',GREY);
highlight(915,900,290,72);
rect(630,665,240,110);text('think',750,735,46);
rect(910,880,300,110);text('call a tool',1060,950,46);
rect(260,880,360,110);text('read the result',440,950,46);
arrow([[885,730],[1000,775],[1055,870]],{stroke:BLUE,strokeWidth:3.4});
arrow([[900,940],[770,960],[630,940]],{stroke:BLUE,strokeWidth:3.4});
arrow([[440,870],[500,775],[615,730]],{stroke:BLUE,strokeWidth:3.4});
text('goal',300,690,46);arrow([[360,675],[490,665],[620,690]]);
arrow([[880,690],[1010,665],[1140,680]]);text('answer',1250,695,46);
text('read a file, run a command, query a database',1440,1060,40,'end',GREY);
const gy=1870,s=0.5,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
person(1170,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('so it keeps going by itself?',390,1270,{to:[335,head],size:46,maxW:420});
cBubble('until the task is done. then it stops.',1080,1270,{to:[1165,head],size:46,maxW:560});
cLabel('linh',390,gy-190);cLabel('an',1110,gy-190,{side:'left'});
signature();
