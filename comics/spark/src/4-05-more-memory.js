// size: 1500x2000
// out: comics/spark/images/4-05-more-memory.png
// kit: tools/comic-kit.js
// Reader gets: more executor memory gives each task more room, so it spills less; the number of tasks in the job does not change.
cCaption('so she goes back to two cores, and gives them more memory',150,{size:62});
text('one executor, 2 cores',390,370,46); text('one executor, 2 cores',1110,370,46);
text('spark.executor.memory = 2g',390,435,38); text('spark.executor.memory = 4g',1110,435,38);
// bottoms aligned at 1100; the 4g box is about twice as tall
rect(80,800,620,300,{strokeWidth:3.4}); rect(800,500,620,600,{strokeWidth:3.4});
[0,1].forEach(i=>{rect(100+i*296,820,284,260,{strokeWidth:2.4});text('task',242+i*296,920,42,'middle',GREY);text('about 524 MB',242+i*296,990,38);});
highlight(826,772,276,62);
[0,1].forEach(i=>{rect(820+i*296,520,284,560,{strokeWidth:2.4});text('task',962+i*296,735,42,'middle',GREY);text('about 1139 MB',962+i*296,815,38);});
arrow([[390,1105],[398,1140],[390,1175]],{strokeWidth:3});
cyl(315,1180,150,150); text('disk',390,1290,42); text('spill',480,1160,42,'start');
cyl(1035,1150,150,150,{stroke:GREY}); text('disk',1110,1260,42,'middle',GREY); text('less spill',1210,1240,42,'start',GREY);
text('same pieces, same number of tasks, more room',W/2,1410,48);
const gy=1870,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
cLabel('an',380,gy-170);
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('in the history server i look at spill, before and after.',920,1620,{to:[370,head+10],size:48,maxW:620});
signature();
