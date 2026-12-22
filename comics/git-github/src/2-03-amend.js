// size: 1500x2000
// out: comics/git-github/images/2-03-amend.png
// kit: tools/comic-kit.js
// Reader gets: git commit --amend replaces your last commit with a corrected one, and the hash changes because it is a new commit.
const gDot=(x,y,h,lost)=>{ell(x,y,50,50,lost?{stroke:GREY,strokeWidth:1.6,fill:'#fff',fillStyle:'solid'}:{fill:'#fff',fillStyle:'solid',strokeWidth:3.2});
  text(h,x,y+68,38,'middle',lost?GREY:INK);};
const gLink=(a,b,c,d,col)=>{const t=Math.atan2(d-b,c-a);line(a+28*Math.cos(t),b+28*Math.sin(t),c-28*Math.cos(t),d-28*Math.sin(t),{strokeWidth:2.8,stroke:col||INK});};
const gBox=(s,x,y,col)=>{const w=s.length*19+44;rect(x-w/2,y-34,w,66,{strokeWidth:2.6,stroke:col||INK,fill:'#fff',fillStyle:'solid'});text(s,x,y+12,38,'middle',col||INK);};
cCaption('an commits, then sees a typo and a file she forgot. she redoes the last commit.',140,{size:60});
highlight(668,985,164,54);
text('before',90,380,46,'start',GREY);
gLink(300,430,750,430); gDot(300,430,'99969b5'); gDot(750,430,'fd5dc0b');
text('Add weekly bokings query',750,562,38);
ell(796,550,160,62,{strokeWidth:2.6});
text('$ git add README.md',140,665,42,'start');
text('$ git commit --amend -m "Add weekly bookings query"',140,730,42,'start');
text('after',90,850,46,'start',GREY);
gLink(300,960,750,960); gDot(300,960,'99969b5'); gDot(750,960,'d9c35d1');
text('Add weekly bookings query',750,1075,38); text('+ README.md',750,1125,38);
gDot(1220,890,'fd5dc0b',true); text('replaced',1220,1010,38,'middle',GREY);
const gy=1880,s=0.5,head=gy-790*s;
person(240,gy,{s,pose:'think',mood:'unsure',look:1});
person(1260,gy,{s,pose:'rest',mood:'neutral',look:-1});
cLabel('an',195,gy-160,{side:'left'}); cLabel('tuan',1305,gy-160);
cBubble('a new hash? i only fixed my last commit.',330,1250,{to:[240,head-4],size:44,maxW:400});
cBubble('amend makes a new commit. only do it before you share.',1050,1275,{to:[1250,head-4],size:44,maxW:680});
signature();
