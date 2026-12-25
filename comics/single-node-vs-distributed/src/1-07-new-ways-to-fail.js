// size: 1500x2000
// out: comics/single-node-vs-distributed/images/1-07-new-ways-to-fail.png
// kit: tools/comic-kit.js
// kit: comics/single-node-vs-distributed/kit.js
// Reader gets: with many machines one can be slow (a straggler) and one can die. A planner, often called the driver or coordinator, must notice and give the work to another.
cCaption('what if one desk is slow, and one is gone?\nsomebody must watch them all.',130,{size:62,maxW:1400});
const lane=(i,p,msg,o={})=>{const y=510+i*265;
  if(!o.gone)snvCore(260,y,0.7,o.mood);
  snvDesk(70,y,300,105,{drawers:1,pw:92});text('desk '+(i+1),263,y+72,38);
  rect(430,y-45,560,60,{strokeWidth:3});if(p)rect(430,y-45,560*p,60,{fill:INK,fillStyle:'hachure',hachureGap:14,strokeWidth:3});
  text(msg,430,y+75,44,'start');};
line(1030,400,1030,1420,{strokeWidth:5,strokeLineDash:[24,16],roughness:0.8});text('finish',1030,375,44);
lane(0,1,'done');lane(1,1,'done');
highlight(420,1069,484,66);
lane(2,0.5,'slow. everybody waits.',{mood:'sleep'});
lane(3,0.3,'gone. desk 1 takes over.',{gone:true});snvCross(260,1235,1.5);
text('a straggler',850,1035,40);
// the planner
rect(1105,470,330,350,{strokeWidth:3});text('the plan',1270,530,46);line(1130,552,1410,552,{strokeWidth:2.4});
[['1','done'],['2','done'],['3','slow'],['4','gone']].forEach(([a,b],i)=>{text('desk '+a,1130,612+i*58,42,'start');text(b,1410,612+i*58,42,'end');});
snvCore(1270,1075,1.15,'neutral');snvDesk(1100,1075,340,170,{drawers:2});
text('the planner',1270,1310,46);
person(190,1880,{s:0.53,mood:'neutral',look:1});
cBubble('one machine can die too. then the whole job starts again.',760,1650,{to:[244,1545],size:50,maxW:600});
cLabel('tuan',235,1790);
signature();
