// size: 1500x2000
// out: comics/ai-agents/images/1-03-good-and-bad.png
// kit: tools/comic-kit.js
// Reader gets: agents are good at first drafts and boring code, and bad at knowing your business rules or spotting a wrong number.
cCaption('it is fast at some work. it does not know our business.',150,{size:62,maxW:1200});
const sheet=(x,title,items,hi)=>{rect(x,330,670,730);text(title,x+335,420,60);line(x+150,450,x+520,450,{strokeWidth:2.4});
  let y=550;items.forEach((t,i)=>{const ls=cWrap(t,590,42);if(i===hi)highlight(x+55,y-44,540,ls.length*54+12);
    ell(x+38,y-13,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1.5});lines(ls,x+65,y,42,54);y+=ls.length*54+75;});};
sheet(60,'good at',['boilerplate and YAML','refactors','first drafts of SQL','explaining code you don\u2019t know']);
sheet(770,'bad at',['our business rules','which table is the trusted one','noticing a wrong number'],2);
const gy=1860,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1150,gy,{s,pose:'think',mood:'neutral',look:-1});
cBubble('does it know revenue means paid only?',400,1215,{to:[335,head],size:46,maxW:480});
cBubble('no. that is still my job.',1100,1215,{to:[1145,head],size:46,maxW:380});
cLabel('tuan',390,gy-200);cLabel('an',1090,gy-200,{side:'left'});
signature();
