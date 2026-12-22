// size: 1500x2000
// out: comics/ai-agents/images/3-10-one-server-many-apps.png
// kit: tools/comic-kit.js
// Reader gets: a short config file plugs the same server into different AI apps, and it holds a connection name, never a password.
cCaption('one config file, and the same guarded tools show up in every app.',110,{size:60});
frame(60,240,1380,530,'editor','.mcp.json');
highlight(298,640,735,46);
['{ "mcpServers": {','    "learn-snowflake": {','      "type": "stdio",','      "command": "uv",','      "args": ["run", "--directory",','        "/path/to/learn_ai_agents", "python",','        "exercises/stage5/mcp_server.py"],','      "env": {"SNOWFLAKE_CONNECTION": "learn_svc"}','} } }']
  .forEach((t,i)=>text(t,100,350+i*46,38,'start'));
['claude code','cursor',"an's own agent"].forEach((n,i)=>{const y=815+i*100;
  rect(60,y,380,75);text(n,250,y+52,42);arrow([[445,y+38],[500,y+36],[555,y+38]]);
  rect(560,y,380,75);text('mcp_server.py',750,y+52,42);arrow([[945,y+38],[1060,y+38+(1-i)*25],[1175,915+(i-1)*60]]);});
cyl(1185,805,250,270);text('snowflake',1310,975,42);
text('each app starts its own copy.',750,1140,40,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(160,gy,{s,mood:'happy',look:1});person(640,gy,{s,mood:'happy',look:1});person(1280,gy,{s,mood:'neutral',look:-1});
cLabel('hoa',205,gy-190);cLabel('bao',685,gy-190);cLabel('an',1235,gy-190,{side:'left'});
cBubble('is my password in that file?',470,1310,{to:[630,head],size:44,maxW:360});
cBubble('no. only the name of a connection.',1130,1310,{to:[1270,head],size:44,maxW:440});
signature();
