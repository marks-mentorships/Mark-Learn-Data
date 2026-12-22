// size: 1500x2000
// out: comics/ai-agents/images/2-09-why-it-stopped.png
// kit: tools/comic-kit.js
// Reader gets: the stop reason says why each reply ended; only tool_use keeps the loop going, and max_turns caps it.
cCaption('when does it stop? every reply says why it ended.',140,{size:64});
rect(560,320,380,110); text('stop_reason?',750,392,52);
const xs=[195,565,935,1305];
highlight(95,648,200,62);
[['tool_use',['run the tools,','go again']],['end_turn',['done: return','the answer']],['max_tokens',['cut off: return,','never run a','half-written','tool call']],['max_turns reached',['return: still','not finished']]].forEach(([k,ls],i)=>{
  const x=xs[i],g=i==3,c=g?GREY:INK;
  arrow([[750+(i-1.5)*90,440],[x+(750-x)*0.25,540],[x,630]],{stroke:c});
  text(k,x,695,g?38:46,'middle',c);
  rect(x-170,720,340,250,{stroke:c,strokeWidth:2.4}); lines(ls,x,775,40,54,'middle',c);});
arrow([[100,640],[70,480],[200,370],[545,365]],{stroke:BLUE,strokeWidth:3.6});
frame(230,1000,1040,165,'editor');
text('for turn in range(1, max_turns + 1):',750,1128,44);
const gy=1900,s=0.48,head=gy-790*s;
person(200,gy,{s,pose:'think',mood:'unsure',look:1});
person(1300,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('tuan',245,gy-170);cLabel('an',1255,gy-170,{side:'left'});
rc.getDefaultOptions().curveFitting=1; // full-size ovals, so the side tails join them
cBubble('and if it never stops asking?',350,1340,{to:[200,head],size:44,maxW:380});
cBubble('max_turns. no endless loop, no endless bill.',1060,1340,{to:[1310,head],size:44,maxW:440});
signature();
