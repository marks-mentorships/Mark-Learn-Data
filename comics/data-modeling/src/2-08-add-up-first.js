// size: 1500x2000
// out: comics/data-modeling/images/2-08-add-up-first.png
// kit: tools/comic-kit.js
// Reader gets: to join safely, first bring the second table to the same grain, one row per booking, and only then join.
// tb2(x,y,cols,rows): table with a header rule; cols = [[name,width,'start'|'end'],...], each column at a fixed x
const tb2=(x,y,cols,rows,sz=40,rh=62)=>{const w=cols.reduce((a,c)=>a+c[1],0);
  rect(x,y,w,rh*(rows.length+1),{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let cx=x;cols.forEach(([n,cw,al='start'],i)=>{const tx=al==='end'?cx+cw-22:cx+22;
    text(n,tx,y+rh*0.7,sz,al,GREY);rows.forEach((r,j)=>text(r[i],tx,y+rh*(j+1)+rh*0.7,sz,al,r[i]==='...'?GREY:INK));cx+=cw;});};
cCaption('the fix: add up the payments first. join after that.',150,{size:62,maxW:1200});
text('1 payments',60,320,44,'start');
tb2(60,345,[['amount_vnd',260,'end']],[['900,000'],['2,100,000']],38,56);
text('booking 2',190,560,38,'middle',GREY);
text('2 add up',390,320,44,'start');
tb2(390,345,[['booking_id',240,'end'],['paid_vnd',200,'end']],[['2','3,000,000']],38,56);
text('one row per booking',610,510,38,'middle',GREY);
text('3 join',890,320,44,'start');
tb2(890,345,[['id',80,'end'],['amount_vnd',250,'end'],['paid_vnd',220,'end']],[['2','3,000,000','3,000,000']],38,56);
curve([[1340,505],[1365,535],[1420,470]],{strokeWidth:5});
arrow([[325,390],[355,385],[383,390]],{strokeWidth:2.6});arrow([[835,390],[860,385],[883,390]],{strokeWidth:2.6});
highlight(150,832,430,52);
const y=frame(90,590,1320,570,'editor','add up, then join');
lines(['WITH paid AS (','  SELECT booking_id, sum(amount_vnd) AS paid_vnd','  FROM app.payments','  GROUP BY booking_id',')','SELECT b.id, b.amount_vnd, paid.paid_vnd','FROM app.bookings b','LEFT JOIN paid ON paid.booking_id = b.id','WHERE b.id = 2;'],130,y+55,40,52);
arrow([[760,856],[680,850],[595,854]],{strokeWidth:2.6});text('same grain as the bookings',780,868,40,'start',GREY);
arrow([[1015,1064],[950,1060],[892,1064]],{strokeWidth:2.6});text('keeps bookings',1035,1053,40,'start',GREY);text('with no payment',1035,1103,40,'start',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1260,gy,{s,mood:'happy',look:-1});
cBubble('count the rows before and after a join.',550,1310,{to:[250,head-6],size:44,maxW:560});
cBubble('400 before, 400 after. now i believe it.',820,1620,{to:[1220,head+10],size:44,maxW:440});
cLabel('tuan',280,1740);cLabel('an',1305,1740);
signature();
