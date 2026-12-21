// size: 2000x1125
// out: decks/analytics-stack/images/06-app-example.png
// Reader gets: one click on book becomes a request, the back end checks it and inserts a row, and that row sits in the app database's bookings table.
const tbl=(x,y,cw,rh,rows)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.72,36,'middle',i==0?GREY:INK);c+=cw[j];});});};
text('example: one booking',1000,115,80);
// 1 front end
const fy=frame(40,250,380,320,'browser');
text('user 5',230,fy+70,40,'middle',GREY);text('listing 2',230,fy+130,46);
rect(140,fy+165,180,66,{strokeWidth:3});text('book',230,fy+212,44);
// 2 back end
rect(640,250,540,320,{strokeWidth:3});
lines(['is listing 2 free? yes','insert into bookings','  (user_id, listing_id)','values (5, 2)'],670,330,38,62);
arrow([[430,380],[530,365],[630,380]],{strokeWidth:3});text('POST',530,295,36);text('/bookings',530,338,36);
arrow([[630,480],[530,495],[430,480]],{strokeWidth:3});text('booked!',530,550,38);
// 3 app db
cyl(1290,200,90,110);text('app db',1400,250,44,'start');text('bookings',1400,295,38,'start',GREY);
const ty=340, rh=62;
highlight(1270,ty+3*rh,690,rh);
tbl(1290,ty,[80,140,180,250],rh,[['id','user_id','listing_id','created_at'],['\u22EE','','',''],['43','12','8','2020-01-04'],['44','5','2','2020-01-04']]);
arrow([[1190,420],[1230,410],[1280,430]],{stroke:BLUE,strokeWidth:3.4});
text('new row',1625,ty+4*rh+50,40,'middle');
// step names
[['1  front end','you click book',230],['2  back end','checks, then writes',910],['3  app db','keeps the row',1625]]
  .forEach(([a,b,x])=>{text(a,x,720,52);text(b,x,775,40,'middle',GREY);});
text('every click becomes a row, and analytics reads those rows later',1000,950,44);
signature();
