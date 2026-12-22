// size: 1500x2000
// out: comics/dbt/images/4-10-what-else-exists.png
// kit: tools/comic-kit.js
// Reader gets: dbt has a wider set of tools around it, and the project an built is the base for all of them.
cCaption('an looks up. there is more out there, for later.',140,{size:62,maxW:1200});
const tool=(x,y,n,d)=>{rect(x,y,660,180,{strokeWidth:2.6});text(n,x+330,y+75,48);text(d,x+330,y+140,38,'middle',GREY);};
tool(60,330,'dbt Cloud','hosted editor and scheduler');tool(780,330,'Fusion','a newer, faster engine');
tool(60,570,'semantic layer','define a metric once');tool(780,570,'SQLFluff','checks sql style');
highlight(400,892,700,100);
rect(370,860,760,165,{strokeWidth:4});text('dbt core + an\u2019s project',W/2,960,54);
tool(60,1100,'audit_helper','compare old and new tables');tool(780,1100,'dbt MCP','lets AI assistants read the project');
const gy=1900,s=0.62,head=gy-790*s;
person(750,gy,{s,pose:'think',mood:'happy'});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('i don\u2019t need all of this today. now i know the names.',1140,1455,{to:[790,head+20],size:44,maxW:460});
cLabel('an',750-70*s,gy-380*s,{side:'left'});
signature();
