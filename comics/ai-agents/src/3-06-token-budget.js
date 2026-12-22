// size: 1500x2000
// out: comics/ai-agents/images/3-06-token-budget.png
// kit: tools/comic-kit.js
// Reader gets: each call resends the whole conversation, so count tokens, not calls, and stop at a budget.
cCaption('each call sends everything again, so each call costs more. an counts tokens, not calls.',130,{size:62});
const base=1072,k=650/26500;
highlight(1085,500,370,100);
[['call 1','2,700',2700],['call 2','8,000',8000],['call 3','16,100',16100],['call 4','26,500',26500]].forEach(([n,v,t],i)=>{
  const x=130+i*240,h=t*k;rect(x,base-h,150,h,{fill:GREY,fillStyle:'hachure',hachureGap:16,fillWeight:1.2});
  text(v,x+75,base-h-22,44);text(n,x+75,base+55,42);});
line(80,base,1060,base);
const by=base-20000*k;for(let x=80;x<1060;x+=52)line(x,by,x+30,by,{stroke:BLUE,strokeWidth:4,roughness:0.6});
text('budget 20,000',100,by-22,44,'start');
rect(1095,505,350,90);text('stop: "budget"',1270,565,44);text('no more tools run',1270,650,40,'middle',GREY);
text('the call that crosses the line is already paid for.',W/2,1185,40,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(250,gy,{s,mood:'neutral',look:1});
person(1200,gy,{s,mood:'neutral',look:-1});
cLabel('linh',250+45,gy-190);cLabel('an',1200-45,gy-190,{side:'left'});
cBubble("so it can't run up a big bill?",330,1320,{to:[260,head-5],size:42,maxW:380});
cBubble('it can go over by one call. never by ten.',1080,1320,{to:[1190,head-5],size:42,maxW:500});
signature();
