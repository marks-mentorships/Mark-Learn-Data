// size: 1500x2000
// out: comics/sql/images/2-02-many-rows-one-number.png
// kit: tools/comic-kit.js
// Reader gets: an aggregate such as COUNT, MIN, MAX, SUM or AVG turns many rows into one value.
// table: header row then data rows; al has one of l, c, r per column
const tbl=(x,y,cw,rh,rows,al,size=38)=>{const w=cw.reduce((a,b)=>a+b,0);
  rect(x,y,w,rh*rows.length,{strokeWidth:3}); line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});
  let c=x; cw.slice(0,-1).forEach(k=>{c+=k;line(c,y,c,y+rh*rows.length,{strokeWidth:1.8,stroke:GREY});});
  rows.forEach((r,i)=>{let c=x;r.forEach((v,j)=>{const a=al[j],tx=a==='l'?c+18:a==='r'?c+cw[j]-18:c+cw[j]/2;
    text(v,tx,y+i*rh+rh*0.72,size,a==='l'?'start':a==='r'?'end':'middle',i==0||v==='NULL'?GREY:INK);c+=cw[j];});});};

cCaption('an aggregate eats many rows and gives back one number.',150,{size:62,maxW:1100});
text('24 rows go in',270,330,42);
for(let i=0;i<24;i++){const x=170+((i*37)%5-2)*9,y=352+i*17;rect(x,y,200,14,{strokeWidth:1.6,roughness:0.8});}
[[2,'42.00'],[10,'35.00'],[18,'88.00']].forEach(([i,v])=>{const y=352+i*17;rect(200,y-18,140,46,{fill:'#fff',fillStyle:'solid',strokeWidth:2.2});text(v,270,y+19,38);});
line(70,790,470,790);line(70,790,235,920);line(470,790,305,920);line(235,920,235,980);line(305,920,305,980);
arrow([[270,995],[270,1035],[270,1075]]);
frame(520,330,940,340,'editor','query.sql');
lines(['SELECT COUNT(*) AS listings,','       MIN(price_per_night) AS lowest,','       MAX(price_per_night) AS highest,','       ROUND(AVG(price_per_night), 2) AS average','FROM listings;'],545,450,38,48);
text('SUM adds them up.',990,760,40,'middle',GREY);text('ROUND(x, 2) keeps two decimals',990,812,40,'middle',GREY);
highlight(655,1152,160,52);
tbl(60,1095,[200,180,190,200],58,[['listings','lowest','highest','average'],['24','12.00','210.00','58.27']],['r','r','r','r'],42);
text('1 row comes out',1110,1165,42,'middle');
const gy=1895,s=0.43,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1}); person(1270,gy,{s,mood:'happy',look:-1});
text('linh',360,1825,44);text('an',1150,1825,44);
cBubble('what does a night cost here?',430,1360,{to:[245,head],size:44,maxW:480});
cBubble('58.27 on average. from 12 to 210.',1070,1360,{to:[1255,head],size:44,maxW:470});
signature();
