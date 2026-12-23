// size: 1500x2000
// out: comics/cicd/images/2-06-workflow-parts.png
// kit: tools/comic-kit.js
// Reader gets: a workflow is a file in the repo that tells GitHub when to run, on which machine, and which steps to do.
cCaption('a workflow is a file that tells github what to run, and when.',110,{size:60,maxW:1300});
const L=(i)=>372+i*47;
highlight(70,L(1)-36,330,135);
frame(40,250,1420,900,'editor','.github/workflows/ci.yml');
lines(['name: CI','on:','  pull_request:','  push:','    branches: [main]','','jobs:','  check:','    runs-on: ubuntu-latest','    steps:','      - uses: actions/checkout@v7','      - uses: astral-sh/setup-uv@v10.4.2','      - run: uv sync --locked','      - run: uv run ruff check .','      - run: uv run ruff format --check .','      - run: uv run sqlfluff lint warehouse/models','      - run: uv run pytest'],80,L(0),38,47);
const br=(x,a,b)=>{const y1=L(a)-30,y2=L(b)+8;line(x-18,y1,x,y1,{strokeWidth:2.4});line(x,y1,x,y2,{strokeWidth:2.4});line(x-18,y2,x,y2,{strokeWidth:2.4});line(x,(y1+y2)/2,x+40,(y1+y2)/2,{strokeWidth:2.4});};
const lab=(s,x,a)=>text(s,x,L(a),38,'start',GREY);
br(580,1,4);lab('event: when',640,2.5);
br(580,7,7);lab('job: a group of steps',640,7);
br(580,8,8);lab('runner: a fresh linux machine',640,8);
br(580,9,9);lab('steps: from top to bottom',640,9);
br(850,10,11);lab('somebody\u2019s published action',910,10.5);
br(1050,12,16);lab('a command, as in',1105,13.6);lab('your terminal',1105,14.6);
const gy=1800,s=0.55,head=gy-790*s;
person(170,gy,{s,pose:'rest',mood:'happy',look:1});
person(1330,gy,{s,mood:'neutral',look:-1});
text('an',170,gy+80,48);text('tuan',1330,gy+80,48);

cBubble('nobody can type --no-verify over there.',850,1330,{to:[1315,head],size:44,maxW:600});
cBubble('the same commands i already type. just written down.',650,1650,{to:[215,head+10],size:44,maxW:520});
signature();
