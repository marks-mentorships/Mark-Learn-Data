// size: 1500x2000
// out: comics/ai-agents/images/2-06-description-steers.png
// kit: tools/comic-kit.js
// Reader gets: Claude picks a tool by reading its description, so say when to use it.
cCaption('how does claude pick? it reads the descriptions. nothing else.',140,{size:64});
rect(330,300,840,100); text('What columns does RAW_ORDERS have?',750,364,42);
arrow([[750,410],[752,435],[750,455]]);
rect(610,465,280,150); text('claude',750,558,56);
arrow([[640,625],[520,670],[400,715]],{stroke:GREY}); arrow([[860,625],[980,665],[1080,705]]);
rect(200,725,360,110,{stroke:GREY}); text('run_sql',380,795,46,'middle',GREY);
rect(910,725,360,110); text('describe_table',1090,795,46);
ell(1090,780,480,180,{stroke:BLUE,strokeWidth:3.6});
text('{"table": "LEARN_SNOWFLAKE.RAW.RAW_ORDERS"}',1440,930,38,'end');
highlight(165,1078,1225,68);
rect(80,965,1340,85,{stroke:GREY}); rect(80,1070,1340,85);
line(110,988,150,1028,{strokeWidth:5});line(150,988,110,1028,{strokeWidth:5});
text('Describes a table',180,1020,40,'start',GREY);
curve([[105,1113],[125,1135],[155,1091]],{strokeWidth:5});
text('Use it before writing SQL when you do not know the columns.',180,1126,40,'start');
const gy=1890,s=0.48,head=gy-790*s;
person(230,gy,{s,pose:'think',mood:'happy',look:1});
person(1270,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('hoa',275,gy-170);cLabel('an',1225,gy-170,{side:'left'});
cBubble('it chose the right one!',400,1325,{to:[245,head],size:46,maxW:360});
cBubble('because i wrote when to use it.',1070,1325,{to:[1255,head],size:46,maxW:380});
signature();
