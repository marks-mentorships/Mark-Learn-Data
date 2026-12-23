// size: 1500x2000
// out: comics/dashboards/images/5-01-the-page-speaks.png
// kit: tools/comic-kit.js
// Reader gets: a dashboard is trusted when it can tell its readers about a problem without its builder.
cCaption('epilogue: 3 april. an is on a beach in da nang. a load has stopped.',120,{size:56,maxW:920,x:540});
// round inset: an on the beach
ell(1270,250,390,390,{strokeWidth:3});
ell(1200,165,60,60);[[1200,120,1200,100],[1160,150,1140,140],[1168,197,1153,212],[1240,150,1259,140],[1168,130,1153,115]].forEach(l=>line(...l,{strokeWidth:2.4}));
person(1285,390,{s:0.3,pose:'wave',mood:'happy'});
curve([[1145,355],[1170,340],[1195,358],[1225,342]]);curve([[1340,358],[1365,342],[1390,358],[1410,345]]);
text('an',1270,495,44);
cBubble('nobody called me. perfect.',720,470,{to:[1080,300],size:44,maxW:400,think:true});
highlight(380,862,600,78);
frame(100,640,1300,790,'browser','Homestay revenue');
text('Data through 2026-03-31',150,780,42,'start',GREY);
rect(150,830,1200,140,{strokeWidth:3.6});text('The data is 3 days old.',680,918,52);
[['Paid revenue','$1,200,000',150],['Paid bookings','2,779',530],['Average booking value','$432',870]].forEach(([l,v,x])=>{
  text(l,x,1110,38,'start',GREY);const q=x+l.length*18.6+34;ell(q,1096,48,48,{strokeWidth:2.4});text('?',q,1110,38);text(v,x,1250,v.length>6?72:90,'start');});
const gy=1900,s=0.48,head=gy-790*s;
person(160,gy,{s,pose:'point',to:[300,1580],mood:'neutral',look:1});
person(1340,gy,{s,mood:'neutral',look:-1});
cBubble('it says the data is old. i\u2019ll decide tomorrow.',690,1565,{to:[190,head],size:44,maxW:640});
cBubble('the load stopped. i\u2019m on it.',790,1810,{to:[1300,head+20],size:44,maxW:520});
text('linh',160,1955,44);cLabel('tuan',1295,1720,{side:'left'});
signature();
