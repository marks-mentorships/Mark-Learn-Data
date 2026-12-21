// size: 1500x2000
// out: comics/analytics-stack/images/2-03-incremental-load.png
// kit: tools/comic-kit.js
// Reader gets: an copies only the bookings newer than the warehouse's latest created_at, about 10,000 a day instead of all 100M.
const tbl=(x,y,cw,rh,rows)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.72,38,'middle',i==0?GREY:INK);c+=cw[j];});});};
cCaption('the app db holds 100M bookings, and about 10,000 new ones arrive every day',150,{size:62});
const cw=[70,150,200,220], rh=58, ty=460, LX=60;
highlight(LX-10,ty+4*rh,660,2*rh);                 // the two new rows
cyl(LX,320,60,72); text('app db',LX+80,345,44,'start'); text('MySQL',LX+80,398,38,'start',GREY);
text('bookings',LX,445,40,'start');
tbl(LX,ty,cw,rh,[['id','user_id','listing_id','created_at'],['\u22EE','','',''],['41','12','5','2020-01-03'],['42','9','2','2020-01-03'],['43','12','8','2020-01-04'],['44','5','2','2020-01-04']]);
cyl(1090,480,260,280); text('warehouse',1220,650,44); text('dw.bookings',1220,700,38,'middle',GREY);
arrow([[LX+665,ty+5*rh],[900,ty+5*rh-40],[1075,680]],{stroke:BLUE,strokeWidth:3.4});
text('2 new rows',890,ty+5*rh+60,40);
text('copy only: where created_at > max(created_at)',W/2,875,44);
text('the warehouse already has rows up to 2020-01-03',W/2,930,38,'middle',GREY);
const gy=1860,s=0.62,head=gy-790*s;
person(300,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1180,gy,{s,pose:'think',mood:'happy',look:-1});
cLabel('tuan',255,gy-230,{side:'left'}); cLabel('an',1225,gy-230);
cBubble('copy all 100M rows every night? my db would crawl.',400,1130,{to:[310,head],size:46,maxW:450});
cBubble('only the new ones: about 10k a day, not 100M.',1090,1130,{to:[1170,head],size:46,maxW:450});
signature();
