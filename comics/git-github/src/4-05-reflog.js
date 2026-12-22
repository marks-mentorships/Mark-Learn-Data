// size: 1500x2000
// out: comics/git-github/images/4-05-reflog.png
// kit: tools/comic-kit.js
// Reader gets: a commit lost by a reset is still listed in git reflog, and a new branch on its hash brings it back.
// commit circle with hash under it and optional message lines; labelled box
const g4c=(x,y,h,msg,o={})=>{const c=o.grey?GREY:INK;ell(x,y,54,54,{stroke:c,strokeWidth:o.grey?2:3.2,fill:'#fff',fillStyle:'solid'});
  if(h)text(h,x,y+66,38,'middle',c);if(msg)msg.forEach((m,i)=>text(m,x,y+112+i*44,38,'middle',c));};
const g4b=(s,x,y,sz=38)=>{const w=s.length*sz*0.52+36;rect(x-w/2,y-sz,w,sz*1.5,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid'});text(s,x,y,sz);};
cCaption('one wrong reset, and a whole report is gone from the log.',150);
frame(80,320,1340,470,'terminal','booking-reports');
highlight(100,648,1010,58);
[['$ git reset --hard HEAD~1',0],['HEAD is now at e6fe9e5 Add host payouts report (#7)',1],['$ git reflog',0],['e6fe9e5 HEAD@{0}: reset: moving to HEAD~1',1],['a4bb2b6 HEAD@{1}: commit: Add season report',2],['$ git branch rescue a4bb2b6',0]]
  .forEach(([l,k],i)=>text(l,115,450+i*62,42,'start',k===1?GREY:INK));
line(387,930,773,930,{stroke:GREY});
g4c(360,930,'e6fe9e5');g4b('add-seasons',360,860);line(360,880,360,902);
g4c(800,930,'a4bb2b6',['Add season report'],{grey:true});
g4b('rescue',1130,945,44);arrow([[1035,930],[950,915],[835,928]],{stroke:BLUE,strokeWidth:3.6});
const gy=1850,s=0.46,head=gy-790*s;
person(300,gy,{s,mood:'unsure',look:1});person(1180,gy,{s,mood:'happy',look:-1});
cBubble('two hours of work!',420,1230,{to:[305,head-6],size:50,maxW:440});
cBubble('you committed it, so git still has it. name it first.',990,1240,{to:[1175,head-6],size:46,maxW:480});
cLabel('an',240,1700,{side:'left'});cLabel('tuan',1240,1700);
text('the reflog is only on this laptop. it never holds uncommitted edits.',W/2,1900,38,'middle',GREY);
signature();
