// size: 1500x2000
// out: comics/ai-agents/images/1-06-tools-and-mcp.png
// kit: tools/comic-kit.js
// Reader gets: agents act through tools, and MCP is one standard plug that lets any agent use a tool server.
cCaption('to do more than talk, the agent needs tools. MCP is one standard way to plug them in.',140,{size:62,maxW:1250});
rect(60,520,400,400);text('the agent',260,600,50);
highlight(300,685,130,64);text('MCP',365,732,46);
rect(445,672,50,96,{fill:'#fff',fillStyle:'solid'});line(462,700,478,700,{strokeWidth:5});line(462,740,478,740,{strokeWidth:5});
[['dbt MCP','list models, read lineage, run dbt',420],['Snowflake MCP','run SQL, describe tables',680],['GitHub MCP','read issues and pull requests',940]].forEach(([n,note,y],i)=>{
  const c=i?{}:{stroke:BLUE,strokeWidth:3.6};
  rect(800,y,560,130);text(n,1080,y+82,48);text(note,1080,y+185,38,'middle',GREY);
  curve([[800,y+65],[730,y+100],[680,y+50],[640,y+65]],c);
  rect(590,y+38,50,54,{fill:'#fff',fillStyle:'solid'});line(590,y+52,562,y+52,{strokeWidth:4});line(590,y+78,562,y+78,{strokeWidth:4});});
const t=frame(840,1280,580,340,'editor');
lines(['"dbt": {','  "command": "uvx",','  "args": ["dbt-mcp"]','}'],880,t+65,40,56);
const gy=1870,s=0.55,head=gy-790*s;
person(340,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('one plug shape. many tools. smallest access that works.',400,1200,{to:[345,head],size:46,maxW:560});
cLabel('an',405,gy-200);
signature();
