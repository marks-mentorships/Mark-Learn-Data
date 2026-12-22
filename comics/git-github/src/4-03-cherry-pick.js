// size: 1500x2000
// out: comics/git-github/images/4-03-cherry-pick.png
// kit: tools/comic-kit.js
// Reader gets: git cherry-pick copies one commit onto the branch you are on, without the commits around it.
// commit circle with hash under it and optional message lines; labelled box
const g4c=(x,y,h,msg,o={})=>{const c=o.grey?GREY:INK;ell(x,y,54,54,{stroke:c,strokeWidth:o.grey?2:3.2,fill:'#fff',fillStyle:'solid'});
  if(h)text(h,x,y+66,38,'middle',c);if(msg)msg.forEach((m,i)=>text(m,x,y+112+i*44,38,'middle',c));};
const g4b=(s,x,y,sz=38)=>{const w=s.length*sz*0.52+36;rect(x-w/2,y-sz,w,sz*1.5,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid'});text(s,x,y,sz);};
cCaption('tuan\u2019s branch is not ready. but one of its three commits fixes a bug an has today.',140,{size:60});
const Y=500,Z=900;
curve([[185,672],[215,570],[295,508],[403,Y]]);line(180,700,333,Z);line(457,Y,1253,Y);
g4c(180,700,null);text('54509a0',115,775,38);
highlight(575,Y-48,450,278);
g4c(430,Y,'4f7e976',['Rename the','orders table']);
g4c(800,Y,'cccc99c',['Count each booking','once per week']);
g4c(1250,Y,'f6255c6',['Add migration','notes']);
g4b('new-warehouse',1250,395);line(1250,414,1250,472);
g4c(360,Z,'d83b176',['Count each booking','once per week']);
g4b('fix-weekly',430,800);line(390,819,372,873);
arrow([[775,728],[670,850],[400,895]],{stroke:BLUE,strokeWidth:3.6});text('copy',720,880,46,'start');
text('$ git switch -c fix-weekly main',600,1000,42,'start');
text('$ git cherry-pick -x cccc99c',600,1060,42,'start');
text('-x writes down where it came from',600,1120,38,'start',GREY);
const gy=1870,s=0.46,head=gy-790*s;
person(260,gy,{s,look:1});person(1150,gy,{s,mood:'happy',look:-1});
cBubble('i want this one, not the other two.',430,1280,{to:[265,head-6],size:46,maxW:480});
cBubble('it is a copy. mine stays where it is.',1070,1280,{to:[1145,head-6],size:46,maxW:480});
cLabel('an',200,1730,{side:'left'});cLabel('tuan',1210,1730);
signature();
