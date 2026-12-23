// size: 1500x2000
// out: comics/cicd/images/1-09-pinned-hooks.png
// kit: tools/comic-kit.js
// Reader gets: you can use hooks that other projects publish, and you pin each one to an exact version so everybody runs the same check.
cCaption('other people publish hooks too. an borrows two,\nand writes down the exact version.',110,{size:60,maxW:1500});
const e=frame(60,240,1380,565,'editor','.pre-commit-config.yaml');
highlight(152,e+50+2*46-37,205,48);
lines(['repos:','  - repo: https://github.com/pre-commit/pre-commit-hooks','    rev: v6.0.0','    hooks:','      - id: check-added-large-files','  - repo: https://github.com/sqlfluff/sqlfluff','    rev: 4.6.1','    hooks:','      - id: sqlfluff-lint','        files: ^warehouse/models/'],100,e+50,38,46);
const flag=(x,y,n)=>{line(x,y-28,x,y+44,{strokeWidth:4});rect(x,y-28,200,56,{strokeWidth:3});text(n,x+100,y+13,40);};
const r1=e+50+2*46-13,r2=e+50+6*46-13;
arrow([[420,r1],[800,r1+4],[1180,r1]],{stroke:BLUE,strokeWidth:4.5});flag(1200,r1,'v6.0.0');
arrow([[390,r2],[750,r2-4],[1100,r2]]);flag(1120,r2,'4.6.1');
const t=frame(60,825,1380,345,'terminal','stays');
lines(['$ git commit -m "Add export"','check for added large files ... Failed','- hook id: check-added-large-files','- exit code: 1','seeds_big.csv (701 KB) exceeds 500 KB.'],100,t+56,38,48);
const gy=1895,s=0.5,head=gy-790*s;
person(130,gy,{s,mood:'neutral',look:1});
person(1370,gy,{s,mood:'happy',look:-1});
cBubble('a tag stays. a branch moves under your feet.',380,1335,{to:[145,head],size:44,maxW:440});
cBubble('and git keeps a big file forever. glad it stopped me.',1010,1395,{to:[1325,head],size:44,maxW:430});
cLabel('tuan',130+70*s,gy-230*s);
cLabel('an',1370-70*s,gy-230*s,{side:'left'});
signature();
