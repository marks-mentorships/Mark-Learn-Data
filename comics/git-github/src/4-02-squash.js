// size: 1500x2000
// out: comics/git-github/images/4-02-squash.png
// kit: tools/comic-kit.js
// Reader gets: interactive rebase melts several messy commits into one clean commit before anyone reviews them.
// commit circle with hash under it and optional message lines; labelled box
const g4c=(x,y,h,msg,o={})=>{const c=o.grey?GREY:INK;ell(x,y,54,54,{stroke:c,strokeWidth:o.grey?2:3.2,fill:'#fff',fillStyle:'solid'});
  if(h)text(h,x,y+66,38,'middle',c);if(msg)msg.forEach((m,i)=>text(m,x,y+112+i*44,38,'middle',c));};
const g4b=(s,x,y,sz=38)=>{const w=s.length*sz*0.52+36;rect(x-w/2,y-sz,w,sz*1.5,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid'});text(s,x,y,sz);};
cCaption('four commits, one idea. nobody needs to read "wip".',170);
text('before',90,420,48,'start');
[['aa5840a','wip'],['5b96d80','wip 2'],['2cbf4c4','fix typo'],['99ad9b8','really done']].forEach(([h,m],i,a)=>{const x=230+i*320;
  if(i<a.length-1)line(x+27,480,x+293,480);g4c(x,480,h,[m]);});
text('$ git rebase -i HEAD~4',90,720,44,'start');
frame(70,750,890,380,'editor','git-rebase-todo');
highlight(96,850,178,56);
['reword aa5840a wip','fixup 5b96d80 wip 2','fixup 2cbf4c4 fix typo','fixup 99ad9b8 really done'].forEach((l,i)=>text(l,110,892+i*62,44,'start'));
text('oldest on top. fixup melts into the line above.',90,1190,38,'start',GREY);
arrow([[1330,640],[1400,790],[1290,920]],{stroke:BLUE,strokeWidth:3.6});
text('after',1200,890,48,'end');
g4c(1220,970,'c0eada8',['Add host','payouts report']);
const gy=1850,s=0.55;person(1120,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('same files at the end. one commit to read.',560,1420,{to:[1110,gy-790*s-6],size:48,maxW:520});
cLabel('an',1180,1720);
signature();
