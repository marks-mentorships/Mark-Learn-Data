// size: 1500x2000
// out: comics/git-github/images/2-04-reset.png
// kit: tools/comic-kit.js
// Reader gets: git reset moves the branch back; soft keeps the changes staged, mixed keeps them unstaged, hard deletes them from your files.
const gDot=(x,y,h,lost)=>{ell(x,y,50,50,lost?{stroke:GREY,strokeWidth:1.6,fill:'#fff',fillStyle:'solid'}:{fill:'#fff',fillStyle:'solid',strokeWidth:3.2});
  text(h,x,y+68,38,'middle',lost?GREY:INK);};
const gLink=(a,b,c,d,col)=>{const t=Math.atan2(d-b,c-a);line(a+28*Math.cos(t),b+28*Math.sin(t),c-28*Math.cos(t),d-28*Math.sin(t),{strokeWidth:2.8,stroke:col||INK});};
const gBox=(s,x,y,col)=>{const w=s.length*19+44;rect(x-w/2,y-34,w,66,{strokeWidth:2.6,stroke:col||INK,fill:'#fff',fillStyle:'solid'});text(s,x,y+12,38,'middle',col||INK);};
cCaption('two commits of guessing went nowhere. an moves main back by two.',140,{size:60});
const lift=(from,dy)=>[...svg.children].slice(from).forEach(e=>e.setAttribute('transform',`translate(0 ${dy})`));
highlight(105,960,1290,84);
const n0=svg.children.length;
gLink(250,480,720,480,GREY); gLink(720,480,1190,480,GREY);
gDot(250,480,'d9c35d1'); gDot(720,480,'ef277bb',true); gDot(1190,480,'e050e7d',true);
text('Experiment:',720,600,38,'middle',GREY); text('guess revenue',720,645,38,'middle',GREY);
text('Experiment:',1190,600,38,'middle',GREY); text('guess again',1190,645,38,'middle',GREY);
gBox('HEAD -> main',250,370); line(250,403,250,452,{strokeWidth:2.4});
gBox('main',1190,370,GREY); line(1190,403,1190,452,{strokeWidth:2.4,stroke:GREY});
arrow([[1110,355],[800,310],[405,360]],{stroke:BLUE,strokeWidth:3.6});
lift(n0,-45);const n1=svg.children.length;
text('$ git reset --hard HEAD~2',W/2,705,48);
text('what happens to guess.sql',W/2,795,44);
rect(100,820,1300,260,{strokeWidth:3});
[907,990].forEach(y=>line(100,y,1400,y,{strokeWidth:1.8,stroke:GREY}));
line(690,820,690,1080,{strokeWidth:2});
[['--soft','stays, staged'],['--mixed (the default)','stays, not staged'],['--hard','gone from the folder']].forEach(([a,b],i)=>{
  const y=878+i*85;text(a,140,y,42,'start');text(b,730,y,42,'start');});
lift(n1,-28);
const gy=1880,s=0.5,head=gy-790*s;
person(220,gy,{s,pose:'rest',mood:'happy',look:1});
person(1260,gy,{s,pose:'rest',mood:'neutral',look:-1});
cLabel('an',175,gy-190,{side:'left'}); cLabel('tuan',1305,gy-190);
cBubble('HEAD~2 means two commits back.',340,1248,{to:[220,head-4],size:46,maxW:400});
cBubble('run git status first. hard also wipes edits you never committed.',1040,1252,{to:[1250,head-4],size:46,maxW:640});
signature();
