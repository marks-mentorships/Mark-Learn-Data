// size: 1500x2000
// out: comics/spark/images/4-04-more-cores.png
// kit: tools/comic-kit.js
// Reader gets: more cores in one executor run more tasks at once, but the tasks share the same memory, so each gets less and may spill to disk.
cCaption('an gives each executor four cores instead of two. the memory stays at 2g.',150,{size:62});
const exec=(x,cores)=>{text('one executor, 2g',x+310,370,48);
  text('spark.executor.cores = '+cores,x+310,440,38);
  rect(x,480,620,520,{strokeWidth:3.4});};
exec(80,2); exec(800,4);
[0,1].forEach(i=>{rect(100,500+i*244,580,236,{strokeWidth:2.4});text('task',390,590+i*244,42,'middle',GREY);text('about 524 MB',390,660+i*244,46);});
highlight(1008,514,312,64);
[0,1,2,3].forEach(i=>{rect(820,500+i*121,580,115,{strokeWidth:2.4});text('task: about 262 MB',1110,572+i*121,44);});
arrow([[1340,985],[1352,1040],[1345,1085]],{stroke:BLUE,strokeWidth:3.6});
cyl(1270,1095,150,160); text('disk',1345,1210,42); text('spill',1290,1055,44,'end');
const gy=1900,s=0.55,head=gy-790*s;
person(400,gy,{s,mood:'unsure',look:1}); person(1080,gy,{s,look:-1});
cLabel('an',350,gy-170,{side:'left'}); cLabel('tuan',1140,gy-170);
cBubble('twice the tasks, half the room for each.',360,1190,{to:[400,head],size:46,maxW:460});
cBubble('and what doesn\u2019t fit goes to disk. that\u2019s slow.',920,1220,{to:[1075,head],size:44,maxW:440});
signature();
