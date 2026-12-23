// size: 1500x2000
// out: comics/ingestion/images/4-07-the-clock.png
// kit: tools/comic-kit.js
// Reader gets: a scheduler starts the pipeline each day and reads its exit code, so an error must never be hidden.
cCaption('a scheduler starts the run at 6:00.\nit only knows what the exit code says.',130,{size:60,maxW:1200});
const tick=(x,y)=>curve([[x-30,y],[x-8,y+25],[x+36,y-32]],{strokeWidth:6,roughness:0.8});
const cross=(x,y)=>{line(x-28,y-28,x+28,y+28,{strokeWidth:6});line(x+28,y-28,x-28,y+28,{strokeWidth:6});};
highlight(865,678,330,62);
['mon','tue','wed','thu','fri'].forEach((d,i)=>{const x=60+i*280;rect(x,350,260,260);text(d,x+130,410,48);(i===2?cross:tick)(x+130,480);});
['exit 0','exit 0','exit 1','exit 0','exit 0'].forEach((t,i)=>text(t,190+i*280,580,40));
arrow([[750,625],[890,665],[1030,625]],{stroke:BLUE,strokeWidth:3.6});
lines(['watermark','stays at tue'],730,720,40,52,'middle',GREY);
text('loads wed + thu',1030,724,40);
rect(60,850,920,170,{strokeWidth:2.4});
text('except Exception: print("oops")',95,915,40,'start'); text('exit 0. everyone thinks it worked.',95,985,40,'start',GREY); cross(1060,935);
rect(60,1060,920,170,{strokeWidth:2.4});
text('except Exception: ... raise',95,1125,40,'start'); text('exit 1. someone gets told.',95,1195,40,'start',GREY); tick(1060,1145);
const gy=1880,s=0.55,head=gy-790*s;
person(1240,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('a failed day is not a lost day. a hidden one is.',620,1430,{to:[1215,head],size:48,maxW:520});
cLabel('an',1240+60*s,gy-380*s);
signature();
