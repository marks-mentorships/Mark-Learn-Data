// size: 1500x2000
// out: comics/ai-agents/images/2-07-round-trip.png
// kit: tools/comic-kit.js
// Reader gets: Claude asks for a query, your code runs it and sends the result back, and Claude answers: two calls.
cCaption('claude never touches the database. it asks, an\'s code runs the query, claude answers.',120,{size:60,maxW:1420});
const X={c:250,m:750,s:1330};
[['claude',X.c],['your code',X.m],['snowflake',X.s]].forEach(([n,x])=>{text(n,x,320,48);rect(x-135,265,270,80);});
[X.c,X.m,X.s].forEach(x=>line(x,350,x,x===X.s?1480:1480,{stroke:GREY,strokeWidth:1.6,roughness:0.8}));
const card=(x,y,w,h)=>rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});
const lbl=(s,y)=>text(s,500,y,38);
// 1: question
arrow([[X.m,450],[500,450],[X.c+5,450]]); rect(230,368,740,62,{fill:'#fff',fillStyle:'solid',strokeWidth:1.6}); text('How many rows are in RAW_ORDERS?',600,412,38);
// 2: tool_use
card(100,490,850,260);
text('tool_use',130,535,38,'start',GREY); text('id toolu_01A',920,535,38,'end'); text('run_sql',130,585,42,'start');
lines(['SELECT COUNT(*) AS N FROM','LEARN_SNOWFLAKE.RAW.RAW_ORDERS'],130,650,38,52);
arrow([[X.c,765],[500,780],[X.m-5,775]]);
// 3: run it
arrow([[X.m,830],[1040,825],[X.s-5,830]]); text('run the query',1040,810,38,'middle',GREY);
arrow([[X.s,905],[1040,910],[X.m+5,905]]); text('[[99]]',1040,890,42);
// 4: tool_result
card(100,960,850,220);
highlight(505,1006,430,58);
text('tool_result',130,1000,38,'start',GREY); text('tool_use_id toolu_01A',920,1050,40,'end');
text('{"columns": ["N"], "rows": [[99]]}',130,1125,40,'start');
arrow([[X.m,1210],[500,1215],[X.c+5,1210]]);
// 5: answer
card(130,1270,600,130); text('There are 99 rows.',430,1325,44); text('end_turn',430,1378,38,'middle',GREY);
arrow([[X.c,1440],[500,1450],[X.m-5,1445]]);
[['call 1',450,775],['call 2',975,1445]].forEach(([n,a,b])=>{line(75,a,75,b,{strokeWidth:2.6});line(75,a,95,a);line(75,b,95,b);
  const t=text(n,50,(a+b)/2,42);t.setAttribute('transform',`rotate(-90 50 ${(a+b)/2})`);});
const gy=1880,s=0.5,head=gy-790*s;
person(1300,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('an',1255,gy-150,{side:'left'});
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('same id on both cards. that is how it matches them.',760,1650,{to:[1240,head+30],size:44,maxW:520});
signature();
