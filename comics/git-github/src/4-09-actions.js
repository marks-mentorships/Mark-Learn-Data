// size: 1500x2000
// out: comics/git-github/images/4-09-actions.png
// kit: tools/comic-kit.js
// Reader gets: a workflow file in .github/workflows makes GitHub run your check on every push and every pull request.
cCaption('an is tired of running check.sh by hand. github can run it on every push.',140,{size:60});
frame(70,340,1000,860,'editor','.github/workflows/ci.yml');
highlight(238,1110,235,58);
[['name: CI',0],['on: [push, pull_request]',0],['jobs:',0],['check:',1],['runs-on: ubuntu-latest',2],['steps:',2],['- uses: actions/checkout@v7',3],['- name: Check reports',3],['run: |',4],['test -f README.md',5],['./check.sh',5]]
  .forEach(([l,n],i)=>text(l,110+[0,28,56,84,115,143][n],470+i*68,44,'start'));
[['when',1,700],['a fresh machine',4,720],['copies the repo there',6,900],['exit code 0 passes',8,400]].forEach(([n,i,x1])=>{const y=455+i*68;
  arrow([[1095,y],[(1095+x1)/2,y-8],[x1,y]],{strokeWidth:2.2,stroke:GREY});
  cWrap(n,330,38).forEach((l,j)=>text(l,1110,y+12+j*44,38,'start'));});
text('push',140,1310,48,'start');
arrow([[270,1295],[330,1285],[400,1295]],{stroke:BLUE,strokeWidth:3.6});
rect(420,1245,230,100);text('runner',535,1310,46);
arrow([[665,1295],[710,1290],[760,1295]]);
curve([[790,1295],[810,1310],[825,1330]],{strokeWidth:5});curve([[825,1330],[860,1280],[900,1250]],{strokeWidth:5});
const gy=1870,s=0.55,head=gy-790*s;
person(1190,gy,{s,mood:'happy',look:-1});
cBubble('the script that found my bug now runs before every merge.',600,1550,{to:[1180,head+10],size:48,maxW:580});
cLabel('an',1250,1730);
signature();
