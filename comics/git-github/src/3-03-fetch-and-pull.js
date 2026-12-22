// size: 1500x2000
// out: comics/git-github/images/3-03-fetch-and-pull.png
// kit: tools/comic-kit.js
// Reader gets: git fetch only updates origin/main, your note of where GitHub is, and git pull also merges it into your branch.
const dot=(x,y,h,o={})=>{const c=o.grey?GREY:INK;ell(x,y,50,50,{stroke:c,strokeWidth:o.grey?1.8:3});text(h,x,y+68,38,'middle',c);};
const link=(x1,y1,x2,y2,o={})=>{const d=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/d,uy=(y2-y1)/d;line(x1+ux*28,y1+uy*28,x2-ux*28,y2-uy*28,{stroke:o.grey?GREY:INK,strokeWidth:o.grey?1.8:3,roughness:1});};
const tag=(n,x,y,cy)=>{const w=n.length*20+50;rect(x-w/2,y-35,w,70,{strokeWidth:2.6});text(n,x,y+13,38);line(x,y<cy?y+37:y-37,x,y<cy?cy-28:cy+78,{strokeWidth:2.4,roughness:1});};
rc.getDefaultOptions().curveFitting=1;
cCaption('tuan pushed a commit in the morning. an\u2019s laptop does not know until it asks.',140,{size:60,maxW:1250});
const y=480;
link(430,y,1030,y);dot(430,y,'9490ad0');dot(1030,y,'d45ef4b');text('Add monthly bookings query',1030,y+120,38);
tag('main',430,375,y);tag('origin/main',1030,375,y);
arrow([[505,395],[760,425],[998,463]],{stroke:BLUE,strokeWidth:3.8});text('main after pull',720,380,38);
text('$ git fetch',110,790,46,'start');lines(['moves origin/main.','your files do not change.'],640,775,44,58);
const t=frame(80,880,1340,240,'terminal');
highlight(476,t+100,176,58);
text('$ git status -sb',130,t+65,38,'start');text('',130,t+140,38,'start',GREY).innerHTML='## main...origin/main <tspan fill="#111">[behind 1]</tspan>';
text('$ git pull',110,1205,46,'start');text('fetch, then merge. main moves too.',640,1205,44,'start');
const gy=1890,s=0.5,head=gy-790*s;
person(1230,gy,{s,mood:'neutral',look:-1});cLabel('an',1275,gy-200);
cBubble('fetch to look first. pull to have the work now.',700,1400,{to:[1205,head],size:46,maxW:520});
signature();
