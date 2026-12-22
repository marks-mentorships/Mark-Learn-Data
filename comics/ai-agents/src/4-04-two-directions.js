// size: 1500x2000
// out: comics/ai-agents/images/4-04-two-directions.png
// kit: tools/comic-kit.js
// Reader gets: MCP works in two directions with Snowflake: apps can come in to your data, and your agents can go out to other tools.
cCaption('MCP again, in two directions. the names are easy to mix up.',140,{size:62});
rect(310,350,860,1110,{strokeWidth:4});text('snowflake',740,420,56);
rect(30,520,220,170);text('claude,',140,590,44);text('cursor',140,648,44);
arrow([[260,605],[330,600],[400,605]]);
rect(410,510,700,190);text('snowflake-managed',760,590,50);text('MCP server',760,660,50);
text('made with CREATE MCP SERVER',760,760,40,'middle',GREY);
line(350,820,1130,820,{strokeWidth:1.6});
rect(360,880,520,110);text('coco, cortex agents',620,950,46);
arrow([[620,1000],[620,1035],[620,1070]]);
rect(360,1080,520,110);text('MCP & tools page',620,1150,46);
arrow([[890,1135],[1060,1135],[1225,1135]],{stroke:BLUE,strokeWidth:4});
rect(1235,1060,235,150);text('github,',1352,1128,44);text('slack',1352,1184,44);
text('the admin turns on each server',640,1250,40,'middle',GREY);
highlight(398,1308,212,62);rect(340,1290,800,150);
text('AI gateway: who may send requests,',740,1352,40);text('and what it costs',740,1410,40);
const gy=1900,s=0.55;
person(1320,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('in: apps reach our data.\nout: our agents reach other tools.',640,1690,{to:[1255,1590],size:44,maxW:700});
cLabel('an',1362,gy-180);
signature();
