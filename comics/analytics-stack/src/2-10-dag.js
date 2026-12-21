// size: 1500x2000
// out: comics/analytics-stack/images/2-10-dag.png
// kit: tools/comic-kit.js
// Reader gets: transforms depend on each other, so a scheduler runs them every night in order (the DAG): raw, then clean, then revenue, then commissions.
cCaption('every night the transforms run in order. commissions must wait for revenue.',150,{size:62});
const X=[440,850,1260], bw=360, bh=96, yRaw=315, yStg=480, yRev=680, yCom=880;
highlight(640,yCom-14,420,bh+28);                     // commissions, still waiting
text('raw',140,yRaw+60,40,'middle',GREY);
['bookings','listings','payments'].forEach((n,i)=>{const x=X[i];
  rect(x-bw/2,yRaw,bw,bh); text('raw.'+n,x,yRaw+62,40);
  arrow([[x,yRaw+bh+6],[x+6,yRaw+bh+35],[x,yStg-8]],{strokeWidth:2.6});
  rect(x-bw/2,yStg,bw,bh); text('stg_'+n,x,yStg+62,40);
  arrow([[x,yStg+bh+6],[(x+850)/2+(i-1)*10,yStg+bh+40],[850+(i-1)*110,yRev-8]],{strokeWidth:2.6});});
rect(700,yRev,300,bh); text('revenue',850,yRev+62,46);
arrow([[850,yRev+bh+6],[858,yRev+bh+50],[850,yCom-16]],{stroke:BLUE,strokeWidth:3.6});
text('then',900,yRev+bh+60,40,'start');
rect(650,yCom,400,bh); text('commissions',850,yCom+62,46);
text('waiting...',1080,yCom+62,40,'start',GREY);
[[yStg+48,'1'],[yRev+48,'2'],[yCom+48,'3']].forEach(([y,n])=>{ell(140,y,72,72,{strokeWidth:2.6});text(n,140,y+15,44);});
text('run order',140,yCom+150,38,'middle',GREY);
ell(1290,yRev+40,120,120,{strokeWidth:3}); line(1290,yRev+40,1290,yRev-5,{strokeWidth:3}); line(1290,yRev+40,1322,yRev+56,{strokeWidth:3});
text('every night',1290,yRev+155,40);
const gy=1900,s=0.58,head=gy-790*s;
person(260,gy,{s,pose:'rest',mood:'happy',look:1});
person(1230,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('linh',215,gy-220,{side:'left'}); cLabel('an',1275,gy-220);
cBubble('so it\u2019s all ready by morning?',350,1240,{to:[270,head],size:44,maxW:420});
cBubble('yes. all our data in one place, cleaned by SQL.',1080,1240,{to:[1220,head],size:44,maxW:600});
signature();
