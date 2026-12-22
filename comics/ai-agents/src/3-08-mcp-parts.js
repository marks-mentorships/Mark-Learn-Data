// size: 1500x2000
// out: comics/ai-agents/images/3-08-mcp-parts.png
// kit: tools/comic-kit.js
// Reader gets: in MCP the host holds the model and the conversation, the client is one connection, and the server only runs tools.
cCaption('everyone wants the same tools in their own ai app. so an moves the tools into one MCP server.',150,{size:56,maxW:1460});
const claudeBox=(x,y)=>{rect(x,y,280,150);text('claude',x+140,y+95,56);};
rect(40,390,560,660);text('host',70,450,52,'start');
text('claude code, cursor,',70,505,38,'start',GREY);text('or your own script',70,552,38,'start',GREY);
claudeBox(80,610);rect(75,860,390,90);text('the conversation',270,918,40);
rect(440,690,160,130);text('client',520,770,44);
rect(1050,390,410,660);text('server',1255,460,52);text('mcp_server.py',1255,515,40,'middle',GREY);
rect(1090,640,330,100);text('run_sql',1255,705,46);rect(1090,800,330,100);text('describe_table',1255,865,42);
lines(['{"name": "run_sql",',' "arguments":',' {"sql": ...}}'],630,560,38,46);
arrow([[605,715],[820,712],[1045,715]]);text('stdio',825,765,40,'middle',GREY);arrow([[1045,795],[820,798],[605,795]]);
lines(['{"columns": ["N"],',' "rows": [[99]]}'],630,860,38,46);
highlight(855,1085,610,62);text('it never sees the conversation.',1450,1128,40,'end');
const gy=1890,s=0.5,head=gy-790*s;
person(250,gy,{s,mood:'neutral',look:1});
person(1200,gy,{s,mood:'neutral',look:-1});
cLabel('hoa',250+45,gy-190);cLabel('an',1200-45,gy-190,{side:'left'});
cBubble('i can keep my own app?',330,1320,{to:[260,head],size:44,maxW:360});
cBubble('yes. any app that speaks MCP can use it.',1060,1315,{to:[1190,head],size:44,maxW:580});
signature();
