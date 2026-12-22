// size: 1500x2000
// out: comics/ai-agents/images/2-05-two-halves.png
// kit: tools/comic-kit.js
// Reader gets: a tool has two halves: a function in your code, and a description that is all Claude sees.
cCaption('now two real tools. each one has two halves.',140,{size:62,maxW:1470});
curve([[750,300],[735,450],[765,600],[735,750],[765,900],[735,1050],[755,1200]],{strokeWidth:2.6});
text('your code',370,340,52); text('what claude sees',1120,340,52);
highlight(78,572,390,56);
frame(30,380,680,440,'editor');
['def run_sql(conn, sql, limit=50):','    cur.execute(sql)','    cur.fetchmany(limit)'].forEach((s,i)=>text(s,55,510+i*55,38,'start'));
text('def describe_table(conn, table):',55,750,38,'start');
arrow([[370,830],[380,890],[370,950]]);
cyl(250,965,250,230); text('snowflake',375,1110,44);
[['run_sql',['run one read-only SELECT.','use it to answer questions.'],390],['describe_table',['get column names and types.','use it before writing SQL.'],640]].forEach(([n,ls,y])=>{
  rect(800,y,660,220); text(n,1130,y+60,46); line(800,y+85,1460,y+85,{strokeWidth:2}); lines(ls,1130,y+140,40,52,'middle');});
arrow([[1130,875],[1132,915],[1130,955]]);
rect(990,970,280,150); text('claude',1130,1063,56);
const gy=1880,s=0.55,head=gy-790*s;
person(750,gy,{s,pose:'rest',mood:'neutral'});
cLabel('an',795,gy-170);
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('at most 50 rows back. every row costs tokens.',1120,1330,{to:[780,head],size:44,maxW:440});
signature();
