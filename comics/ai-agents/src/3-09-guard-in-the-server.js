// size: 1500x2000
// out: comics/ai-agents/images/3-09-guard-in-the-server.png
// kit: tools/comic-kit.js
// Reader gets: an app you don't control may skip its checks, so the guards belong inside the server.
cCaption("but other apps don't know about an's guards. so the guards move into the server too.",130,{size:56,maxW:1440});
const gate=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});
  line(x+w/3,y+14,x+w/3,y+h-14,{strokeWidth:2.2});line(x+w*2/3,y+14,x+w*2/3,y+h-14,{strokeWidth:2.2});};
frame(40,290,1420,400,'editor','mcp_server.py');
highlight(468,468,280,50);
['@mcp.tool()','def run_sql(sql: str) -> dict:','    allowed, reason = check_sql(sql)','    if not allowed:','        raise ToolError(f"Query blocked: {reason}")','    return query(get_conn(), sql)']
  .forEach((t,i)=>text(t,80,410+i*48,40,'start'));
rect(40,800,230,100);text('any app',155,866,46);
text('check_sql',520,745,42);gate(480,770,80,170);
text('LEARN_READER',920,745,42);gate(880,770,80,170);
cyl(1210,750,230,220);text('snowflake',1325,890,40);
arrow([[275,850],[370,846],[475,850]]);arrow([[565,850],[720,846],[875,850]]);arrow([[965,850],[1080,846],[1205,850]]);
text('query tag: learn-mcp',1450,1030,40,'end',GREY);
arrow([[500,945],[460,985],[455,1020]],{stroke:BLUE,strokeWidth:3.6});
rect(90,1025,760,175);lines(['is_error: True','Query blocked: first word DELETE','is not allowed'],120,1078,40,48);
const gy=1890,s=0.5,head=gy-790*s;
person(250,gy,{s,mood:'neutral',look:1});
person(1200,gy,{s,mood:'neutral',look:-1});
cLabel('tuan',250+45,gy-190);cLabel('an',1200-45,gy-190,{side:'left'});
cBubble('so nobody can go around it?',330,1330,{to:[260,head],size:44,maxW:360});
cBubble('every call goes through the server.',1090,1330,{to:[1190,head],size:44,maxW:460});
signature();
