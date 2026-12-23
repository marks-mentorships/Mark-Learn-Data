// size: 1500x2000
// out: comics/dashboards/images/1-09-a-fair-comparison.png
// kit: tools/comic-kit.js
// Reader gets: a number needs something to compare with, and the two periods must be of the same length.
cCaption('march is up 17.6% on february. but february is three days shorter.',150,{size:62,maxW:1200});
const base=880,k=440/1200000;
[[400,'february',1020600,'1,020,600'],[860,'march',1200000,'1,200,000']].forEach(([x,m,v,l])=>{const h=v*k;
  rect(x,base-h,240,h,{fill:INK,fillStyle:'hachure',hachureGap:18,strokeWidth:3,roughness:0.8});
  text(l,x+120,base-h-24,48);text(m,x+120,base+60,46);});
line(330,base,1170,base,{strokeWidth:3,roughness:0.6});
text('+17.6%',750,370,72);
text('1,020,600 / 28 days = 36,450',W/2,1045,52);
text('1,200,000 / 31 days = 38,710',W/2,1125,52);
highlight(645,1163,215,88);
text('+6.2%',W/2,1232,80);
text('change = (this - last) / last',W/2,1305,40,'middle',GREY);
text('in SQL, lag(revenue) OVER (ORDER BY month) reads the month before',W/2,1365,38,'middle',GREY);
const gy=1900,s=0.55,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1});
person(1350,gy,{s,pose:'think',mood:'neutral',look:-1});
cBubble('17.6%! let\u2019s celebrate.',590,1515,{to:[175,head],size:46,maxW:420});
cBubble('a small cake. per day it is 6.2%.',830,1770,{to:[1325,head],size:46,maxW:520});
text('linh',150,1955,44);
cLabel('an',1305,1780,{side:'left'});
signature();
