// size: 1500x2000
// out: comics/cicd/images/2-07-empty-machine.png
// kit: tools/comic-kit.js
// Reader gets: the runner starts empty, so every job first copies the repo, then installs the tools, and only then checks.
const tk=(x,y)=>{ell(x,y,56,56,{strokeWidth:2.4});curve([[x-14,y],[x-4,y+12],[x+15,y-13]],{strokeWidth:3});};
const xx=(x,y)=>{ell(x,y,56,56,{strokeWidth:2.4});line(x-12,y-12,x+12,y+12,{strokeWidth:3});line(x+12,y-12,x-12,y+12,{strokeWidth:3});};

cCaption('the machine starts empty. no repo, no python packages, nothing of yours.',120,{size:60,maxW:1300});
const box=(x,y,n)=>{rect(x,y,620,370,{strokeWidth:3.4});line(x,y+55,x+620,y+55,{strokeWidth:2});text(n,x+30,y+42,38,'start',GREY);};
box(40,290,'1');box(840,290,'2');box(40,760,'3');box(840,760,'4');
text('(empty)',350,520,44,'middle',GREY);
// folder
line(1070,400,1150,400);line(1150,400,1170,425);rect(1070,425,160,110);text('stays/',1150,495,40);
highlight(935,562,430,58);text('actions/checkout@v7',1150,605,40);
// toolbox
rect(260,880,180,100);curve([[310,880],[320,845],[380,845],[390,880]]);line(260,915,440,915);rect(335,900,30,30,{fill:'#fff',fillStyle:'solid'});
text('astral-sh/setup-uv@v10.4.2',350,1040,40);text('uv sync --locked',350,1095,40);
tk(1150,915);text('uv run pytest',1150,1040,40);
arrow([[675,475],[825,475]],{stroke:BLUE,strokeWidth:4});
arrow([[1000,672],[520,748]]);arrow([[675,945],[825,945]]);
text('--locked: exactly the versions in',350,1185,38,'middle',GREY);text('uv.lock, or fail',350,1235,38,'middle',GREY);
const gy=1800,s=0.55,head=gy-790*s;
person(220,gy,{s,pose:'think',mood:'neutral',look:1});
text('an',220,gy+80,48);

cBubble('a file that is only on my laptop cannot help me there.',880,1480,{to:[270,head+10],size:48,maxW:560});
signature();
