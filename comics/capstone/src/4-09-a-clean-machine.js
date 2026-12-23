// size: 1500x2000
// out: comics/capstone/images/4-09-a-clean-machine.png
// kit: tools/comic-kit.js
// Reader gets: CI runs the checks on a new, empty machine for each change, so it finds what only works on your laptop.
cCaption('it works on an\u2019s laptop. does it work on a computer that has nothing?',140,{size:60,maxW:1200});
const ty=frame(20,300,840,820,'editor','.github/workflows/ci.yml');
const code=[['on:',0],['push:',1],['branches: [main]',2],['pull_request:',1],['...',0],['runs-on: ubuntu-latest',2],['steps:',2],
 ['- uses: actions/checkout@v7',3],['- uses: astral-sh/setup-uv@v10.4.2',3],['- run: uv venv --python 3.12',3],['- run: uv pip install -r requirements.txt',3],['- run: uv run ruff check .',3],['- run: uv run pytest',3]];
code.forEach(([s,d],i)=>text(s,48+d*22,ty+55+i*55,38,'start'));
['1 get the code','2 get uv','3 a new environment','4 the packages','5 read the code for mistakes','6 run the tests'].forEach((s,i)=>{
  const y=ty+55+(7+i)*55;text(s,900,y,38,'start');});
// a small empty computer
rect(1060,340,260,180);rect(1078,358,224,144,{strokeWidth:2});line(1190,520,1190,555);line(1130,557,1250,557);
highlight(1035,578,310,66);text('starts empty',1190,625,48);
text('a step fails: the rest do not run',W/2,1180,42);
cCaption('the pull request gets a red cross. blocking the merge needs a rule on main.',1250,{size:42,maxW:1100});
const gy=1900,s=0.45,head=gy-790*s;
person(1150,gy,{s,mood:'happy',look:-1});text('an',1150,gy+75,46);
cBubble('it finds the file i forgot to commit.',640,1460,{to:[1120,head],size:48,maxW:520});
signature();
