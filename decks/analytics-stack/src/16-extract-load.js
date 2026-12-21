// size: 2000x1125
// out: decks/analytics-stack/images/16-extract-load.png
// Reader gets: an incremental load copies only the rows newer than what the warehouse already has.
const tbl=(x,y,cw,rh,rows)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{text(v,c+cw[j]/2,y+i*rh+rh*0.72,38,'middle',i==0?GREY:INK);c+=cw[j];});});};
text('incremental load: copy only what\u2019s new',1000,115,80);
const cw=[80,160,230,250], hd=['id','user_id','listing_id','created_at'];
const src=[hd,['\u22EE','','',''],['41','12','5','2020-01-03'],['42','9','2','2020-01-03'],['43','12','8','2020-01-04'],['44','5','2','2020-01-04']];
const dw=[hd,['\u22EE','','',''],['41','12','5','2020-01-03'],['42','9','2','2020-01-03'],['43','12','8','2020-01-04'],['44','5','2','2020-01-04']];
const ty=360, rh=66;
highlight(30,ty+4*rh,740,2*rh); highlight(1230,ty+4*rh,740,2*rh);
cyl(40,170,80,100); text('app database',145,215,44,'start'); text('MySQL',145,262,38,'start',GREY);
cyl(1240,170,80,100); text('warehouse',1345,215,44,'start'); text('dw',1345,262,38,'start',GREY);
text('bookings',40,335,42,'start'); text('dw.bookings',1240,335,42,'start');
tbl(40,ty,cw,rh,src); tbl(1240,ty,cw,rh,dw);
lines(['where created_at','> max(created_at)'],1000,470,42,54,'middle');
arrow([[790,ty+5*rh],[1000,ty+5*rh-14],[1222,ty+5*rh]],{stroke:BLUE,strokeWidth:3.4});
text('2 new rows',1000,ty+5*rh+60,40,'middle');
text('already has rows up to 2020-01-03',1240,ty+6*rh+55,38,'start',GREY);
text('100M rows in total, ~10,000 new a day',40,915,44,'start');
text('incremental load: copy 10k rows, not 100M',40,980,44,'start');
text('run nightly, after midnight: enough for most',40,1045,40,'start',GREY);
signature();
