// size: 1500x2000
// out: comics/spark/images/5-01-linh-gets-her-answer.png
// kit: tools/comic-kit.js
// Reader gets: the finished job answers the question: hoi an gets many views for each booking, and spark is only worth it when the data is too big for simpler tools.
cCaption('epilogue: last month\u2019s views, counted on the cluster, in one small table',150,{size:62});
frame(60,300,1380,500,'browser','views and bookings, last month');
highlight(90,715,1320,66);
const xs=[190,430,700,1130];
[['city','views','bookings','views per booking'],['Hanoi','18.0M','180,000','100'],['Da Nang','9.0M','90,000','100'],['Hoi An','12.0M','40,000','300']].forEach((r,i)=>{
  r.forEach((v,j)=>text(v,xs[j],460+i*100,46,'middle',i?INK:GREY));});
[490,590,690].forEach(y=>line(100,y,1400,y,{strokeWidth:2}));
text('310,000 bookings in all',W/2,855,42,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1}); person(750,gy,{s,pose:'think'}); person(1270,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('linh',190,gy-150,{side:'left'}); cLabel('tuan',795,gy-150); cLabel('an',1315,gy-150);
cBubble('hoi an: many look, few book. let\u2019s find out why.',340,1035,{to:[235,head],size:44,maxW:460});
cBubble('should we use spark for everything now?',950,1000,{to:[750,head],size:42,maxW:480});
cBubble('no. if it fits on one machine, keep it simple.',1165,1275,{to:[1270,head],size:44,maxW:440});
signature();
