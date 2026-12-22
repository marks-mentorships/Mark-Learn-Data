// size: 1500x2000
// out: comics/spark/images/3-06-inside-the-memory.png
// kit: tools/comic-kit.js
// Reader gets: an executor's memory has three parts, and the part for spark's work is shared between running tasks and cached data.
cCaption('a 4g executor does not give your tasks 4 GB',150,{size:64,maxW:1200});
// 800px = 4096 MB
highlight(505,705,345,50);
text('4096 MB',490,305,48);
rect(90,330,800,800,{strokeWidth:3.4});line(90,389,890,389);line(90,685,890,685);
text('reserved, 300 MB',490,372,38);
text('user memory, about 1518 MB',490,550,44);
text('spark\u2019s work,',495,742,44,'end');text('about 2278 MB',515,742,44,'start');
line(90,908,890,908,{strokeWidth:2.6,strokeLineDash:[18,14]});
lines(['execution: sorts, joins, shuffles','about 1139 MB'],420,800,38,52,'middle');
lines(['storage: cached data','about 1139 MB'],420,1010,38,52,'middle');
arrow([[830,908],[830,840],[830,775]],{stroke:BLUE,strokeWidth:3.6});arrow([[830,908],[830,990],[830,1050]],{stroke:BLUE,strokeWidth:3.6});
lines(['each can','borrow','free space'],930,830,42,56);
lines(['(4096 - 300) x 0.6','= about 2278'],930,500,44,62);
const gy=1870,s=0.6,head=gy-790*s;
person(330,gy,{s,mood:'neutral',look:1});cLabel('an',280,gy-210,{side:'left'});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('if space runs short, execution can push cached data out.',820,1275,{to:[345,head-6],size:46,maxW:740});
signature();
