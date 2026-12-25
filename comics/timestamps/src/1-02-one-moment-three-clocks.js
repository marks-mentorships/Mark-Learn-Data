// size: 1500x2000
// out: comics/timestamps/images/1-02-one-moment-three-clocks.png
// kit: tools/comic-kit.js
// kit: comics/timestamps/kit.js
// Reader gets: one moment has many clock times. 10:30 in Hanoi is 03:30 in UTC, the reference clock, and 22:30 the evening before in New York.
cCaption('what if booking 44 was made in Hanoi?\none moment, read by three clocks.',140,{size:64});
line(70,560,1430,560,{strokeWidth:4});
[[750,625,255],[750,625,750],[750,625,1245]].forEach(([x,y,t],i)=>line(750,563,t,i===1?705:700,{strokeWidth:2.6,roughness:0.8}));
tsPin(750,560,1.5);text('booking 44',840,410,52,'start');
text('time',1430,535,42,'end',GREY);
highlight(95,1190,325,78);
[[255,22,30,'New York','fri 3 january','22:30','m'],[750,3,30,'UTC','sat 4 january','03:30','m'],[1245,10,30,'Hanoi','sat 4 january','10:30','s']].forEach(([x,h,m,n,d,t,sky])=>{
  tsClock(x,885,185,h,m);text(n,x,1135,60);text(d,x,1245,46);text(t,x+(sky==='s'?30:25),1345,76);
  sky==='s'?tsSun(x-110,1318,20):tsMoon(x-110,1318,28);});
text('the reference clock',750,1187,38,'middle',GREY);
line(502,1090,502,1360,{strokeWidth:3,stroke:GREY,strokeLineDash:[14,12],roughness:0.6});
text('midnight',502,1405,42,'middle',GREY);
const gy=1890,s=0.52,head=gy-790*s;
person(200,gy,{s,look:1,mood:'happy'});cLabel('tuan, engineer',245,gy-60,{size:44});
cBubble('Hanoi and New York:\nthe same hands,\nbut 12 hours apart.',800,1620,{to:[250,head+70],size:50,maxW:620});
signature();
