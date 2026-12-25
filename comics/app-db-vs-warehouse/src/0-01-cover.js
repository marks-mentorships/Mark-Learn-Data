// size: 1500x2000
// out: comics/app-db-vs-warehouse/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: the app database keeps booking 44 as one whole row. The warehouse keeps the same booking as one cell in each column strip.
text('app database',W/2,215,124);text('vs warehouse',W/2,360,124);
text('one booking, two homes.',W/2,485,60);
const rows=[['42','checked_out','3,000,000'],['43','checked_out','3,000,000'],['44','checked_out','1,500,000'],['45','cancelled','1,800,000'],['46','checked_out','6,600,000'],['47','checked_out','2,400,000'],['48','checked_out','2,800,000']];
const y0=860,rh=108,ry=i=>y0+i*rh;
// one swipe through both homes, at the height of booking 44
highlight(52,ry(2)-5,1396,92);
[45,785].forEach(x=>cyl(x,620,670,1090,{strokeWidth:3.6}));
rows.forEach((r,i)=>{const y=ry(i),t=y+56;rect(68,y,624,80,{strokeWidth:3});
  text(r[0],88,t,42,'start');text(r[1],172,t,42,'start');text(r[2],676,t,42,'end');});
[[810,86],[914,284],[1216,214]].forEach(([x,w],c)=>{rect(x,y0-8,w,7*rh-10,{strokeWidth:3});
  rows.forEach((r,i)=>c===2?text(r[c],x+w-10,ry(i)+56,40,'end'):text(r[c],x+w/2,ry(i)+56,40));});
text('app database',380,1800,58);text('warehouse',1120,1800,58);
signature();
