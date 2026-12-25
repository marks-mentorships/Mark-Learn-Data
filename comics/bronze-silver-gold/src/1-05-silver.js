// size: 1500x2000
// out: comics/bronze-silver-gold/images/1-05-silver.png
// kit: tools/comic-kit.js
// Reader gets: silver is cleaned, deduplicated and matched across sources: one row per real thing, here one row per ad.
// rack(x,y,w,hs): two posts and one board per height in hs, from top to bottom. Returns the top y of every board.
const rack=(x,y,w,hs)=>{const h=hs.reduce((a,b)=>a+b,0);
  [x,x+w-24].forEach(px=>rect(px,y-40,24,h+100,{strokeWidth:3}));let by=y;
  return hs.map(v=>{by+=v;rect(x-22,by,w+44,24,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});return by;});};
cCaption('now the middle shelf is silver: fix it, match it, keep it once.',130,{size:62,maxW:1050});
const row=(x,y,w,h,c,m,sz)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3});const by=y+h/2+sz*0.33;text('7',x+30,by,sz,'start');text(c,x+w*0.2,by,sz,'start');text(m,x+w-28,by,sz,'end');};
row(80,330,640,110,'Da Nagn','4500000',54);row(780,330,640,110,'Da Nagn','4500000',54);
text('loaded 09:02',400,310,42,'middle',GREY);text('loaded 09:07',1100,310,42,'middle',GREY);
arrow([[400,455],[420,500],[400,545]],{strokeWidth:3.6});arrow([[1100,455],[1080,500],[1100,545]],{strokeWidth:3.6});
rect(80,560,1340,510,{strokeWidth:3});
[['1','fix it',645],['2','match it',815],['3','keep it once',985]].forEach(([n,t,y])=>{ell(150,y-16,76,76,{strokeWidth:3});text(n,150,y,48);text(t,215,y,54,'start');});
line(100,730,1400,730,{strokeWidth:1.4,stroke:GREY});line(100,900,1400,900,{strokeWidth:1.4,stroke:GREY});
text('our list: Da Nagn',620,645,48,'start');arrow([[1035,630],[1070,627],[1110,630]]);text('Da Nang',1135,645,48,'start');
text('the app: Da Nang',620,815,48,'start');arrow([[1035,800],[1070,797],[1110,800]]);text('city_id 2',1135,815,48,'start');
text('09:02',700,985,48,'middle',GREY);line(630,972,770,966,{strokeWidth:4});text('09:07 is the newest',850,985,48,'start');
arrow([[1120,1080],[1112,1165],[1120,1250]],{strokeWidth:4});
const [b]=rack(230,1190,1040,[215]);
text('int_ads: an intermediate model',290,b-158,42,'start');
highlight(300,b-132,900,120);
rect(290,b-140,920,136,{strokeWidth:3.4});
[['ad_id','7',330,'start'],['city_id','2',470,'start'],['city_name','Da Nang',640,'start'],['cost_vnd','4500000',1180,'end']].forEach(([h,v,x,a])=>{text(h,x,b-98,38,a,GREY);text(v,x,b-37,56,a);});
const gy=1850,k=0.45;
person(170,gy,{s:k,look:1});cLabel('hoa',205,gy-85);
person(1290,gy,{s:k,look:-1,mood:'happy'});cLabel('an',1255,gy-85,{side:'left'});
cBubble('and my two files?',480,1590,{to:[210,gy-318],size:46,maxW:300});
cBubble('one real ad, one row.',915,1640,{to:[1252,gy-300],size:46,maxW:300});
signature();
