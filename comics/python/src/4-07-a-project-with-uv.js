// size: 1500x2000
// out: comics/python/images/4-07-a-project-with-uv.png
// kit: tools/comic-kit.js
// Reader gets: pyproject.toml says which packages a project needs, and uv.lock records the exact versions so every computer gets the same ones.
cCaption('an\u2019s script needs its own project, so that it works on tuan\u2019s computer too.',140,{size:62,maxW:1250});
const y0=frame(50,270,1400,390,'terminal');
['$ uv init --no-package booking-report','$ cd booking-report','$ uv add duckdb','$ uv add --dev pytest','$ uv run main.py','Hello from booking-report!'].forEach((l,i)=>text(l,90,y0+55+i*48,38,'start'));
highlight(930,696,190,52);
rect(100,690,480,160);text('pyproject.toml',340,734,42);text('"duckdb>=2.0.1"',340,783,40);text('what is allowed',340,826,38,'middle',GREY);
rect(800,690,460,160);text('uv.lock',1030,736,44);text('duckdb 2.0.1',1030,783,40);text('what you got',1030,826,38,'middle',GREY);
arrow([[590,770],[690,770],[792,770]]);
const lap=(x,n)=>{rect(x,915,360,170);line(x-30,1095,x+390,1095,{strokeWidth:5});text(n,x+180,960,42);
 rect(x+40,975,280,95,{strokeWidth:2});text('.venv',x+180,1012,38,'middle',GREY);text('duckdb 2.0.1',x+180,1056,38);};
lap(230,'an');lap(820,'tuan');
arrow([[850,855],[640,880],[470,910]]);arrow([[1030,858],[1010,885],[1000,910]]);
text('$ uv sync',1220,1010,38,'start');
text('both files go into git. .venv does not',750,1140,38,'middle',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1});person(1350,gy,{s,mood:'happy',look:-1});
cLabel('an',200,1760);cLabel('tuan',1300,1830,{side:'left'});
cBubble('it works on my computer.',560,1300,{to:[195,head-5],size:44,maxW:470});
cBubble('now it works on mine. one command.',940,1640,{to:[1310,head-5],size:44,maxW:470});
signature();
