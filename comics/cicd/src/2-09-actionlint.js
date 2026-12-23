// size: 1500x2000
// out: comics/cicd/images/2-09-actionlint.png
// kit: tools/comic-kit.js
// Reader gets: a workflow file can have mistakes too, and actionlint finds them before you push.
const tk=(x,y)=>{ell(x,y,56,56,{strokeWidth:2.4});curve([[x-14,y],[x-4,y+12],[x+15,y-13]],{strokeWidth:3});};
const xx=(x,y)=>{ell(x,y,56,56,{strokeWidth:2.4});line(x-12,y-12,x+12,y+12,{strokeWidth:3});line(x+12,y-12,x-12,y+12,{strokeWidth:3});};

cCaption('who checks the file that runs the checks?',150,{size:60,maxW:1420});
highlight(230,515,168,52);
let y=frame(60,270,1380,320,'editor','.github/workflows/ci.yml');
['jobs:','  check:','    runs_on: ubuntu-latest'].forEach((l,i)=>{text(String(7+i),130,y+70+i*70,42,'end',GREY);text(l,165,y+70+i*70,42,'start');});
y=frame(60,630,1380,310,'terminal','stays');
lines(['$ actionlint','.github/workflows/ci.yml:9:5:','unexpected key "runs_on" for "job" section.','...'],90,y+52,40,54);
line(640,787,760,787,{strokeWidth:2.4});text('line 9, column 5',780,800,40,'start',GREY);
y=frame(60,990,680,200,'terminal','stays');text('$ actionlint',90,y+55,40,'start');
tk(810,1090);text('fixed: it prints nothing',855,1105,44,'start');
const gy=1800,s=0.55,head=gy-790*s;
person(220,gy,{s,pose:'rest',mood:'unsure',look:1});
text('an',220,gy+80,48);

cBubble('one underscore. i found it here, not after three pushes.',880,1500,{to:[270,head+10],size:48,maxW:560});
signature();
