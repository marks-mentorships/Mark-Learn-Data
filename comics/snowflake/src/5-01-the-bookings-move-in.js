// size: 1500x2000
// out: comics/snowflake/images/5-01-the-bookings-move-in.png
// kit: tools/comic-kit.js
// Reader gets: the whole path in one picture: files or app data go to a stage, into raw tables, through dbt and out to a dashboard, with roles and limits around it.
cCaption('the shop was practice. now the bookings move in: 100M rows, and about 10,000 more a day.',140,{size:60,maxW:1250});
const box=(x,y,w,label,h=130)=>{rect(x,y,w,h);text(label,x+w/2,y+80,46);};
box(60,500,280,'app db');
box(520,500,260,'stage'); box(850,500,220,'RAW'); box(1160,500,220,'dbt');
box(1160,780,220,'marts');
rect(520,730,520,230); text('dashboard',780,790,46);
highlight(720,850,278,62);
rect(550,820,460,115,{strokeWidth:2});
text('revenue 1.20M, paid only',780,895,38);
arrow([[345,565],[430,558],[512,565]],{stroke:BLUE,strokeWidth:3.8});
arrow([[785,565],[815,562],[845,565]]); arrow([[1075,565],[1115,562],[1155,565]]);
arrow([[1270,635],[1272,700],[1270,772]]); arrow([[1155,845],[1100,840],[1048,845]]);
// fence from stage to dashboard
const fence=(x1,y1,x2,y2)=>{line(x1,y1,x2,y2,{strokeWidth:2.4});const n=Math.round(Math.hypot(x2-x1,y2-y1)/60);
  for(let i=0;i<=n;i++){const x=x1+(x2-x1)*i/n,y=y1+(y2-y1)*i/n;line(x,y-22,x,y+22,{strokeWidth:3});}};
fence(460,430,1440,430); fence(1440,430,1440,1010); fence(460,1010,1440,1010); fence(460,430,460,515); fence(460,615,460,1010);
const sign=(x,y,w,h=80)=>rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.4});
sign(560,390,200); text('roles',660,445,42);
sign(900,390,230); text('policies',1015,445,42);
sign(540,1000,620,150); text('10-credit limit',850,1055,40,'middle',GREY); line(700,1042,1000,1040,{strokeWidth:4}); text('a bigger limit, on purpose',850,1120,42);
const gy=1900,s=0.45,head=gy-790*s;
person(250,gy,{s,pose:'rest',mood:'neutral',look:1});
person(750,gy,{s,pose:'wave',mood:'happy'});
person(1260,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('linh',215,gy-180,{side:'left'}); cLabel('an',800,gy-180); cLabel('tuan',1295,gy-180,{size:44});
cBubble('how are we doing?',250,1330,{to:[250,head],size:44,maxW:300});
cBubble('look: 1.20M, paid only. defined once.',760,1310,{to:[750,head],size:44,maxW:380});
cBubble('and my app db is fast.',1250,1330,{to:[1260,head],size:44,maxW:300});
signature();
