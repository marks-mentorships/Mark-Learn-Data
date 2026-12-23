// size: 1500x2000
// out: comics/cicd/images/1-05-ruff.png
// kit: tools/comic-kit.js
// Reader gets: a linter reads your code without running it, and each message says where the problem is and which rule found it.
cCaption('ruff is a linter for python. it reads the code and does not run it.',100,{size:60,maxW:1250});
const e=frame(60,240,1380,390,'editor','stays/extra.py');
lines(['import os','','','def add_tag(tag, tags=[]):','    tags.append(tag)','    return tags'],110,e+52,40,44);
ell(497,e+174,148,70,{stroke:BLUE,strokeWidth:4.5,roughness:1});
const t=frame(60,655,1380,500,'terminal','stays');
text('$ ruff check --output-format concise stays/extra.py',100,t+65,38,'start');
const my=t+150;
highlight(470,my-42,115,58);
text('stays/extra.py:1:8: F401 [*] `os` imported but unused',100,my,46,'start');
[[100,405,'file',0,250],[418,458,'line, column',1,438],[478,578,'the rule',0,528],[598,665,'ruff can fix this one',1,780]].forEach(([a,b,l,row,lx])=>{
  const m=(a+b)/2,ly=my+80+row*58;
  line(a,my+18,b,my+18,{strokeWidth:2.6,roughness:0.6});line(m,my+20,m,ly-40,{strokeWidth:2.2,roughness:0.6});text(l,lx,ly,38,'middle',GREY);});
lines(['stays/extra.py:4:23: B006 Do not use mutable data structures','for parameter defaults'],100,t+345,40,50);
const gy=1895,s=0.5,head=gy-790*s;
person(130,gy,{s,mood:'neutral',look:1});
person(1370,gy,{s,mood:'neutral',look:-1});
cBubble('ruff check --fix removed the import. it left the list alone.',458,1345,{to:[145,head],size:44,maxW:540});
cBubble('every call shares that one list. that fix is yours.',1090,1350,{to:[1355,head],size:44,maxW:440});
cLabel('an',130+70*s,gy-230*s);
cLabel('tuan',1370-70*s,gy-230*s,{side:'left'});
signature();
