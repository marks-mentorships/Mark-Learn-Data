// size: 1500x2000
// out: comics/scd-vs-snapshots/images/1-05-a-copy-a-day.png
// kit: tools/comic-kit.js
// Reader gets: a daily snapshot copies the whole table every night. each answer is a join on the day, and for "before" you first find the day it changed.
cCaption('or copy the whole table every night, and join on the day.',140,{size:64,maxW:1200});
// 268 nights, 3px each, the newest on top
const ny=d=>340+(268-d)*3.2;
for(let d=1;d<=268;d++){const j=((d*37)%11)-5;line(90+j,ny(d),440+j,ny(d),{strokeWidth:1.3,roughness:0.5,stroke:'#444'});}
text('268 copies',265,1250,46);text('one per night',265,1300,40,'middle',GREY);
highlight(652,1083,760,60);
[[268,'2020-06-30','now?',['1,500,000','900,000','450,000'],330],[226,'2020-05-19','before?',['1,500,000','700,000','450,000'],630],[90,'2020-01-04','on 4 january?',['1,300,000','600,000','450,000'],930]].forEach(([d,day,q,ps,y])=>{
  line(446,ny(d),640,y+130,{strokeWidth:3});rect(640,y,790,275,{strokeWidth:3});line(640,y+72,1430,y+72,{strokeWidth:2.4});
  text(day,670,y+52,44,'start');text(q,1400,y+52,44,'end');
  ['7  Bamboo Villa','8  Train Street Flat','9  Beach Cabin'].forEach((n,i)=>{const yy=y+128+i*64;text(n,670,yy,42,'start',i===1?INK:GREY);text(ps[i],1400,yy,42,'end',i===1?INK:GREY);});});
text('homes 7, 8 and 9 of 24',1430,1250,38,'end',GREY);
const gy=1880,s=0.6,head=gy-790*s;
person(270,gy,{s,mood:'happy',look:1});
cBubble('for "before", take the last night before the price changed.',900,1600,{to:[325,head+50],size:50,maxW:560});
cLabel('tuan',325,1760);
signature();
