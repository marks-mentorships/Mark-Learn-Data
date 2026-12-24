// size: 1500x2000
// out: comics/index-vs-partition/images/1-08-neighbours.png
// kit: tools/comic-kit.js
// kit: comics/index-vs-partition/kit.js
// Reader gets: clustering keeps alike rows close together, so each block has a narrow smallest and largest value (min and max) and most blocks are skipped.
cCaption('linh asks about Da Nang. keep each city together, and most drawers stay shut.',140,{size:60,maxW:1250});
const ax=190,cw=205,px=50,bh=34;
highlight(ax+cw+8,364,cw-16,980);
const panel=(y,rows)=>rows.forEach(([a,b],i)=>{const yy=y+i*px,hit=a<=1&&b>=1;
  text(String(i+1),130,yy+bh-4,40,'end',hit?INK:GREY);
  rect(ax+a*cw+6,yy,(b-a+1)*cw-12,bh,hit?{strokeWidth:3,fill:INK,fillStyle:'hachure',hachureGap:13,fillWeight:2,roughness:0.7}:{strokeWidth:2.4,stroke:GREY});});
text('in the order they came in',60,335,46,'start');text('opens 8 of 8',1440,335,46,'end');
panel(370,[[0,5],[0,5],[0,5],[0,5],[0,5],[0,5],[0,5],[0,4]]);
['Da Lat','Da Nang','Hanoi','Ho Chi\nMinh City','Hoi An','Singapore'].forEach((c,i)=>{line(ax+i*cw,785,ax+i*cw,895,{strokeWidth:1.4,stroke:GREY});
  c.split('\n').forEach((l,k,a)=>text(l,ax+(i+0.5)*cw,853+(k-(a.length-1)/2)*42,40));});
line(ax+6*cw,785,ax+6*cw,895,{strokeWidth:1.4,stroke:GREY});
panel(930,[[0,0],[0,1],[1,2],[2,2],[2,3],[3,4],[4,4],[4,5]]);
text('clustered by city',1440,970,46,'end');text('opens 2 of 8',1440,1030,46,'end');
const gy=1900,s=0.52,head=gy-790*s;
person(220,gy,{s,mood:'happy',look:1});
cBubble('now a drawer holds one or two cities, not all six.',620,1620,{to:[255,head+20],size:46,maxW:470});
cLabel('an',270,gy-60);
lines(['one bar is one drawer','with 50 bookings. it runs','from its first city','to its last, a to z.'],960,1560,40,54,'start',GREY);
signature();
