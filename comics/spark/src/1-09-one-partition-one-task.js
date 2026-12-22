// size: 1500x2000
// out: comics/spark/images/1-09-one-partition-one-task.png
// kit: tools/comic-kit.js
// Reader gets: spark runs one task per partition and one task per core at a time, so partitions decide how much runs in parallel.
cCaption('one partition is one task. one core runs one task at a time.',150,{size:64});
rect(880,330,520,720);text('local[4]: 4 cores',1140,400,48);
highlight(1060,925,160,62);
[['Hanoi, 40','Hanoi, 20'],['Da Nang, 30','Da Nang, 50'],['Hanoi, 60','Hoi An, 10']].forEach((r,i)=>{const y=435+i*150;
  rect(80,y,360,130);r.forEach((v,j)=>text(v,260,y+55+j*52,42));
  arrow([[455,y+65],[700,y+63],[955,y+65]]);
  rect(970,y+10,340,110,{strokeWidth:2.6});text('task '+(i+1),1140,y+82,48);});
rect(970,895,340,120,{strokeWidth:2.6,strokeLineDash:[14,12]});text('idle',1140,972,50);
lines(['a rule of thumb:','2 to 4 partitions per core'],80,950,44,55,'start',GREY);
const gy=1900,s=0.55,head=gy-790*s;
person(300,gy,{s,look:1});person(1180,gy,{s,look:-1,mood:'unsure'});
cBubble('one core has nothing to do.',370,1235,{to:[310,head],size:46,maxW:400});
cBubble('three partitions, so only three tasks. i need more pieces.',1050,1235,{to:[1170,head],size:44,maxW:520});
cLabel('tuan',255,gy-230,{side:'left'});cLabel('an',1225,gy-230);
signature();
