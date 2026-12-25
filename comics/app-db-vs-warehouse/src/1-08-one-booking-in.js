// size: 1500x2000
// out: comics/app-db-vs-warehouse/images/1-08-one-booking-in.png
// kit: tools/comic-kit.js
// Reader gets: a new booking goes to one place in a row store and to twelve strips in a column store, so most warehouses like big batches.
cCaption('so why not keep the app like this too?\nwatch one new booking come in.',150,{maxW:1380});
highlight(66,316,1368,68);
rect(60,310,1380,80,{fill:'none',strokeWidth:3.4});
[['400',125],['55',225],['8',300],['2020-06-29',470],['android',700],['confirmed',915],['2,700,000',1165],['...',1335]].forEach(([v,x])=>text(v,x,365,46));
const vname=(s,x,y,size)=>{const t=text(s,x,y,size,'start',GREY);t.setAttribute('transform',`rotate(-90 ${x} ${y})`);};
cyl(60,600,430,740,{strokeWidth:3.6});cyl(570,575,870,765,{strokeWidth:3.6});
// bars: the new one on top
for(let i=0;i<7;i++)rect(85,770+i*72,380,52,{strokeWidth:i?2.4:4,fill:i?'#fff':'#d6d6d6',fillStyle:'solid'});
text('400',275,812,44);
arrow([[275,398],[268,560],[275,760]],{strokeWidth:5});
const names=['id','user_id','listing_id','created_at','check_in','nights','adults','children','babies','platform','state','amount_vnd'];
names.forEach((n,i)=>{const x=592+i*69.5;rect(x,790,56,410,{strokeWidth:2.8});rect(x,790,56,52,{strokeWidth:4,fill:'#d6d6d6',fillStyle:'solid'});vname(n,x+35,1185,38);
  arrow([[640+i*62,398],[650+i*64,580],[x+28,780]],{strokeWidth:3});});
text('app database',275,1405,54);text('warehouse',1005,1405,54);
text('1 place',275,1480,60);text('12 places',1005,1480,60);
const gy=1870,s=0.44,head=gy-790*s;
person(190,gy,{s,look:1,mood:'happy'});
cBubble('too much work for one booking.\ni bring the warehouse many at once.',850,1690,{to:[240,head+60],size:48,maxW:900});
cLabel('tuan',190+70*s,gy-35);
signature();
