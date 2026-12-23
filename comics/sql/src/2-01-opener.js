// size: 1500x2000
// out: comics/sql/images/2-01-opener.png
// kit: tools/comic-kit.js
// Reader gets: chapter 2 is about counting rows in groups and putting two tables side by side.
cChapter('chapter 2','count and join','how many bookings does each city have?');
[[170,8,'Hanoi'],[370,6,'Da Nang'],[570,3,'Hue']].forEach(([x,n,t])=>{
  for(let i=0;i<n;i++)rect(x-70+(i%2)*8,1400-i*44,140,38,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});
  text(t,x,1510,44);});
const grid=(x,y)=>{rect(x,y,360,240,{strokeWidth:3});line(x,y+60,x+360,y+60,{strokeWidth:2.6});
  [120,180].forEach(k=>line(x,y+k,x+360,y+k,{strokeWidth:1.6,stroke:GREY}));line(x+180,y,x+180,y+240,{strokeWidth:1.8,stroke:GREY});};
grid(760,900); grid(1040,1320);
rect(952,1030,156,40,{strokeWidth:2.4}); rect(1052,1450,156,40,{strokeWidth:2.4});
curve([[1030,1072],[1000,1250],[1100,1320],[1130,1446]],{stroke:BLUE,strokeWidth:4});
ell(1030,1072,16,16,{stroke:BLUE,fill:BLUE,fillStyle:'solid'}); ell(1130,1448,16,16,{stroke:BLUE,fill:BLUE,fillStyle:'solid'});
signature();
