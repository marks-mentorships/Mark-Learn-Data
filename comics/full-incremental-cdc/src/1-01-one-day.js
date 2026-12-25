// size: 1500x2000
// out: comics/full-incremental-cdc/images/1-01-one-day.png
// kit: tools/comic-kit.js
// Reader gets: rows in an app are added, changed and deleted all day, and the copy in the warehouse only knows what the last load brought.
cCaption('a made-up day in the app.\nfour things change.',140,{size:64});
const card=(x,y,n,t,a)=>{rect(x,y,680,190,{strokeWidth:3.2});ell(x+58,y+58,68,68,{strokeWidth:3});text(n,x+58,y+73,44);
  text(t,x+655,y+72,42,'end',GREY);text(a,x+112,y+75,46,'start');};
card(60,300,'1','17:47','booking 45 is new');text('pending, 1,800,000 VND',100,455,46,'start');
card(760,300,'2','18:00','booking 44');text('confirmed',800,455,44,'start',GREY);arrow([[1022,440],[1055,437],[1092,440]],{strokeWidth:3});text('checked_in',1112,455,46,'start');
card(60,510,'3','21:00','booking 44 again');text('checked_in',100,665,42,'start',GREY);arrow([[340,650],[372,647],[410,650]],{strokeWidth:3});text('checked_out',428,665,46,'start');
card(760,510,'4','later','booking 43 deleted');text('checked_out, 3,000,000 VND',800,665,43,'start');line(795,653,1392,643,{strokeWidth:4});
// the copy in the warehouse
text('the copy in the warehouse',750,748,46);
cyl(480,785,540,335);
highlight(570,912,360,60);text('from last night',750,956,46);
[['43','checked_out'],['44','confirmed']].forEach(([a,b],i)=>{text(a,570,1020+i*56,44,'start');text(b,660,1020+i*56,44,'start');});
const gy=1800,s=0.42,head=gy-790*s;
[[230,'linh, founder'],[750,'tuan, engineer'],[1240,'an, analyst']].forEach(([x,n],i)=>{person(x,gy,{s,mood:i?'happy':'unsure',look:[1,0,-1][i]});text(n,x,gy+58,42);});
cBubble('will our copy know all this?',240,1175,{to:[230,head-8],size:46,maxW:300});
cBubble('i can load it in three ways.',750,1262,{to:[750,head-8],size:44,maxW:400});
cBubble('let us test all three.',1255,1190,{to:[1240,head-8],size:46,maxW:300});
signature();
