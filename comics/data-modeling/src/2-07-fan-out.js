// size: 1500x2000
// out: comics/data-modeling/images/2-07-fan-out.png
// kit: tools/comic-kit.js
// Reader gets: when the table you join to has several rows per booking, the booking repeats and its amount is counted again: this is fan-out.
// tb2(x,y,cols,rows): table with a header rule; cols = [[name,width,'start'|'end'],...], each column at a fixed x
const tb2=(x,y,cols,rows,sz=40,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0);
  rect(x,y,w,rh*(rows.length+1),{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach(([n,cw,al='start'],i)=>{const tx=al==='end'?cx+cw-22:cx+22;
    text(n,tx,y+rh*0.7,sz,al,GREY);rows.forEach((r,j)=>text(r[i],tx,y+rh*(j+1)+rh*0.7,sz,al,r[i]==='...'?GREY:INK));cx+=cw;});};
cCaption('bao joins bookings to payments. now the total is too high.',150,{size:62,maxW:1200});
rect(100,340,520,110,{strokeWidth:3});text('booking 2: 3,000,000',360,410,44);
[['deposit 900,000',290],['balance 2,100,000',420]].forEach(([s,y])=>{rect(900,y,500,100,{strokeWidth:3});text(s,1150,y+64,44);});
line(625,380,895,340);line(625,410,895,470);
const y=frame(100,550,1300,310,'editor','bookings with payments');
lines(['SELECT b.id, b.amount_vnd, p.kind, p.amount_vnd AS paid_vnd','FROM app.bookings b','JOIN app.payments p ON p.booking_id = b.id','WHERE b.id = 2;'],140,y+58,40,54);
highlight(368,974,276,120);
tb2(220,910,[['id',130,'end'],['amount_vnd',300,'end'],['kind',300],['paid_vnd',300,'end']],
  [['2','3,000,000','deposit','900,000'],['2','3,000,000','balance','2,100,000']]);
line(380,1115,630,1115,{strokeWidth:2.6});
text('6,000,000',628,1170,44,'end');line(420,1163,640,1147,{strokeWidth:4});
text('3,000,000',690,1170,44,'start');
text('all bookings: 400 rows become 563. no error.',750,1240,40,'middle',GREY);
const gy=1880,s=0.55,head=gy-790*s;
person(230,gy,{s,pose:'wave',mood:'happy',look:1});
person(1260,gy,{s,mood:'unsure',look:-1});
cBubble('great month!',560,1360,{to:[270,head-6],size:48,maxW:380});
cBubble('one booking, two payments. the join wrote its price twice.',800,1650,{to:[1215,head+10],size:44,maxW:500});
cLabel('bao',180,1740,{side:'left'});cLabel('an',1305,1740);
signature();
