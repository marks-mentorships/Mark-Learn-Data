// size: 1500x2000
// out: comics/git-github/images/4-07-tag-and-release.png
// kit: tools/comic-kit.js
// Reader gets: a tag is a name that stays on one commit, and a GitHub release is a page built on that tag.
// commit circle with hash under it and optional message lines; labelled box
const g4c=(x,y,h,msg,o={})=>{const c=o.grey?GREY:INK;ell(x,y,54,54,{stroke:c,strokeWidth:o.grey?2:3.2,fill:'#fff',fillStyle:'solid'});
  if(h)text(h,x,y+66,38,'middle',c);if(msg)msg.forEach((m,i)=>text(m,x,y+112+i*44,38,'middle',c));};
const g4b=(s,x,y,sz=38)=>{const w=s.length*sz*0.52+36;rect(x-w/2,y-sz,w,sz*1.5,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid'});text(s,x,y,sz);};
cCaption('the bug is fixed. an gives this exact version a name that never moves.',140,{size:60});
line(147,520,423,520);
g4c(120,520,'107eb8c');g4c(450,520,'4fad7a3',['Fix the target','total (#28)']);
g4b('main',450,420,44);line(450,442,450,493,{strokeWidth:2.4});
highlight(505,475,265,80);
add(rc.polygon([[520,520],[560,485],[750,485],[750,555],[560,555]],O({strokeWidth:3})));ell(550,520,14,14,{strokeWidth:2});
text('v1.0.0',655,533,42);
const y0=frame(800,340,640,440,'browser','releases/tag/v1.0.0');
text('v1.0.0',840,y0+75,56,'start');text('what\u2019s changed',840,y0+150,44,'start');
['Add new guests report #1','Add definitions page #3','and more'].forEach((l,i)=>text(l,840,y0+225+i*60,40,'start',i<2?INK:GREY));
frame(80,800,1340,310,'terminal');
['$ git tag -a v1.0.0 -m "First release"','$ git push origin v1.0.0','$ gh release create v1.0.0 --title "v1.0.0" \\','      --generate-notes --verify-tag']
  .forEach((l,i)=>text(l,115,915+i*54,44,'start'));
text('git push alone does not send tags',W/2,1155,40,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(280,gy,{s,mood:'happy',look:1});person(1180,gy,{s,mood:'happy',look:-1});
cBubble('so v1.0.0 is what i showed the investors?',400,1300,{to:[285,head-6],size:44,maxW:580});
cBubble('always. main moves on, the tag stays.',1120,1300,{to:[1175,head-6],size:44,maxW:440});
cLabel('linh',220,1770,{side:'left'});cLabel('an',1240,1770);
signature();
