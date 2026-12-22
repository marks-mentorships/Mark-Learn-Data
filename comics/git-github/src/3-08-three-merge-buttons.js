// size: 1500x2000
// out: comics/git-github/images/3-08-three-merge-buttons.png
// kit: tools/comic-kit.js
// Reader gets: GitHub can merge a pull request in three ways, which leave the same files but a different history on main.
const dot=(x,y,h,o={})=>{const c=o.grey?GREY:INK;ell(x,y,50,50,{stroke:c,strokeWidth:o.grey?1.8:3});text(h,x,y+68,38,'middle',c);};
const link=(x1,y1,x2,y2,o={})=>{const d=Math.hypot(x2-x1,y2-y1),ux=(x2-x1)/d,uy=(y2-y1)/d;line(x1+ux*28,y1+uy*28,x2-ux*28,y2-uy*28,{stroke:o.grey?GREY:INK,strokeWidth:o.grey?1.8:3,roughness:1});};
const tag=(n,x,y,cy)=>{const w=n.length*20+50;rect(x-w/2,y-35,w,70,{strokeWidth:2.6});text(n,x,y+13,38);line(x,y<cy?y+37:y-37,x,y<cy?cy-28:cy+78,{strokeWidth:2.4,roughness:1});};
cCaption('tuan\u2019s pull request #4 has two commits. the green button has three choices.',130,{size:58,maxW:1250});
text('create a merge commit',80,315,46,'start');
link(220,490,620,490);link(620,490,1150,490);link(220,490,440,390);link(440,390,850,390);link(850,390,1150,490);
dot(440,390,'e8e08d4');dot(850,390,'68c95af');dot(220,490,'b4b1139');dot(620,490,'c9eb48a');dot(1150,490,'81f99ce');
text('keeps every commit, and a loop',1420,610,40,'end',GREY);
highlight(70,642,420,62);
text('squash and merge',80,690,46,'start');
link(220,760,620,760);link(620,760,1020,760);
dot(220,760,'b4b1139');dot(620,760,'c9eb48a');dot(1020,760,'7606b60');text('Add repeat guests report (#4)',1020,875,38);
text('one commit per pull request',1420,935,40,'end',GREY);
text('rebase and merge',80,985,46,'start');
link(220,1050,540,1050);link(540,1050,860,1050);link(860,1050,1180,1050);
dot(220,1050,'b4b1139');dot(540,1050,'c9eb48a');dot(860,1050,'e66ffd1');dot(1180,1050,'fe0ecba');
text('a straight line, copies with new hashes',1420,1170,40,'end',GREY);
const gy=1920,s=0.47,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});person(1120,gy,{s,mood:'happy',look:-1});
cLabel('an',195,gy-170,{side:'left'});cLabel('tuan',1160,gy-170);
cBubble('which one is right?',360,1310,{to:[240,head],size:44,maxW:460});
cBubble('ask your team. we squash:\none request, one commit.',1070,1340,{to:[1110,head],size:44,maxW:620});
signature();
