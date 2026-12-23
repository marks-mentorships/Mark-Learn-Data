// size: 1500x2000
// out: comics/capstone/images/4-10-a-stranger-can-run-it.png
// kit: tools/comic-kit.js
// Reader gets: a project is finished when somebody else can clone it, follow the README and get green checks.
cCaption('an copies the project into a repo of its own, then plays the stranger',140,{size:60,maxW:1150});
let ty=frame(30,290,970,360,'terminal','make the repo');
lines(['$ cp -R stack ~/homestay-stack','$ cd ~/homestay-stack','$ git init -b main','$ git add .','$ git commit -m "Homestay analytics stack"'],60,ty+52,38,54);
ty=frame(30,680,970,530,'terminal','be the stranger');
highlight(52,ty+52+7*54-40,200,52);
lines(['$ git clone ~/homestay-stack /tmp/stranger','$ cd /tmp/stranger','$ uv venv --python 3.12','$ uv pip install -r requirements.txt','$ uv run ruff check .','All checks passed!','$ uv run pytest','3 passed'],60,ty+52,38,54);
cCaption('in: code, SQL, tests, source files, README',400,{size:40,maxW:420,x:1250});
cCaption('out: warehouse/, .venv/. rebuilt by the pipeline or installed again',820,{size:40,maxW:420,x:1250});
const gy=1900,s=0.42,head=gy-790*s;
person(230,gy,{s,pose:'wave',mood:'happy',look:1});person(1150,gy,{s,mood:'happy',look:-1});
text('tuan',230,gy+75,46);text('an',1150,gy+75,46);
cBubble('and the data?',300,1330,{to:[232,head],size:46,maxW:360});
cBubble('stays out. the pipeline builds it again.',1050,1350,{to:[1146,head],size:44,maxW:560});
signature();
