// size: 1500x2000
// out: comics/cicd/images/1-08-hook-gate.png
// kit: tools/comic-kit.js
// Reader gets: a pre-commit hook runs your checks after you type git commit, and a failing check means there is no commit.
cCaption('a hook is a script that git runs for you.\nthis one runs before every commit.',110,{size:60,maxW:1450});
const e=frame(60,250,940,500,'editor','.pre-commit-config.yaml');
lines(['repos:','  - repo: local','    hooks:','      - id: ruff-check','        name: ruff check','        entry: ruff check --force-exclude','        language: unsupported','        types: [python]'],100,e+52,38,49);
['once per clone:','pre-commit install'].forEach((l,i)=>text(l,1240,450+i*60,40,'middle',GREY));
line(60,1010,1440,1010,{strokeWidth:3.4});
rect(100,850,360,110,{strokeWidth:3});text('stays/wave.py',280,918,42);
arrow([[470,905],[520,905],[575,905]]);
text('pre-commit',720,820,46);
line(600,845,600,1010,{strokeWidth:6});line(840,845,840,1010,{strokeWidth:6});[875,920,965].forEach(y=>line(600,y,840,y,{strokeWidth:4}));
ell(1180,910,150,150,{strokeWidth:3});text('commit',1180,808,44);
const t=frame(520,1070,920,390,'terminal','stays');
highlight(550,t+80,378,52);
lines(['$ git commit -m "Add wave"','ruff check ... Failed','- hook id: ruff-check','- exit code: 1','F401 [*] `sys` imported but unused'],560,t+62,38,54);
const gy=1900,s=0.55,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});
cBubble('no commit. good. i fix it, add it, and try again.',900,1680,{to:[265,head+15],size:46,maxW:600});
cLabel('an',230-70*s,gy-260*s,{side:'left'});
signature();
