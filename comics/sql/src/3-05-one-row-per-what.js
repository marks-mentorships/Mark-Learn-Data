// size: 1500x2000
// out: comics/sql/images/3-05-one-row-per-what.png
// kit: tools/comic-kit.js
// Reader gets: the grain is what one row stands for: bookings has one row per booking, payments has one row per payment try.
// al: one letter per column, l(eft) r(ight) c(entre)
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a=='l'?c+18:a=='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.5+size*0.34,size,a=='l'?'start':a=='r'?'end':'middle',i==0||v=='NULL'?GREY:INK);c+=cw[j];});});};
cCaption('before an adds up money, tuan asks one question: one row per what?',130,{size:62,maxW:1250});
text('bookings',130,350,44,'start'); text('one row per booking',1370,350,40,'end');
tbl(130,370,[120,300,300,280],56,[['id','check_in','check_out','status'],['44','2020-01-17','2020-01-21','completed']],'rlll');
text('4 nights x 35.00 = 140.00',750,560,44,'middle',GREY);
text('42.00 + 98.00 = 140.00',750,625,44,'middle',GREY);
text('payments',130,710,44,'start');
highlight(880,672,500,52);
text('one row per payment try',1370,710,40,'end');
tbl(130,730,[120,300,240,240],56,[['id','booking_id','amount','status'],['58','44','42.00','paid'],['60','44','98.00','paid']],'rrrl');
curve([[128,455],[60,560],[50,700],[65,790],[125,813]],{strokeWidth:2.8});
curve([[128,445],[35,540],[22,760],[50,850],[125,870]],{strokeWidth:2.8});
['a booking can have 0, 1 or 2 payment rows.','a failed try is a row too.'].forEach((t,i)=>text(t,750,1010+i*50,42,'middle',GREY));
const gy=1900,s=0.5,head=gy-790*s;
person(140,gy,{s,pose:'point',to:[420,1600],mood:'neutral',look:1});
person(1360,gy,{s,pose:'think',mood:'neutral',look:-1});
cLabel('tuan',178,gy-220*s);
cLabel('an',1322,gy-220*s,{side:'left'});
cBubble('one booking. how many rows of payments?',420,1320,{to:[165,head],size:46,maxW:420});
cBubble('two. a deposit, then the rest.',1080,1320,{to:[1335,head],size:46,maxW:420});
signature();
