// size: 1500x2000
// out: comics/terminal/images/2-09-the-pipe.png
// kit: tools/comic-kit.js
// Reader gets: a pipe feeds the output of one command into the next, so small commands add up.
cCaption('each command does one small job. the pipe | joins them.',140,{size:62,maxW:1200});
rect(60,600,520,200); text('grep ERROR server.log',320,715,42);
line(580,660,850,660); line(580,740,850,740); text('|',715,728,80);
rect(850,600,250,200); text('wc -l',975,715,48);
arrow([[1110,700],[1180,690],[1260,700]]);
text('3',1340,730,110);
[[450,480],[640,480],[830,480]].forEach(([x,y])=>{rect(x,y,160,66,{strokeWidth:2.4});text('ERROR',x+80,y+46,38);});
arrow([[640,590],[720,570],[830,585]],{strokeWidth:2.4});
const y=frame(230,870,1040,260,'terminal','homestay');
highlight(795,y+32,40,56);
lines(['$ grep ERROR server.log | wc -l','3'],270,y+75,44,72);
text('wc -l counts lines',1230,y+147,40,'end',GREY);
const gy=1920,s=0.52,head=gy-790*s;
person(250,gy,{s,mood:'happy',look:1});
person(1180,gy,{s,mood:'happy',look:-1});
cBubble('the left side\u2019s answer becomes the right side\u2019s question.',400,1310,{to:[252,head-4],size:46,maxW:540});
cBubble('so i can build my own command?',1120,1310,{to:[1178,head-4],size:46,maxW:420});
cLabel('tuan',295,1790); cLabel('an',1135,1790,{side:'left'});
signature();
