// size: 1500x2000
// out: comics/spark/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the reader can do every step in the spark course by asking mark for access.
text('the end',W/2,230,130);
cCaption('now do it yourself, on your own practice cluster',480,{size:56,maxW:1400});
const gy=1200,s=0.5;
['linh','tuan','an','hoa','bao'].forEach((n,i)=>{const x=190+i*280;person(x,gy,{s,pose:'wave',mood:'happy'});text(n,x,gy+90,54);});
rect(180,1420,1140,280,{strokeWidth:3.4});
text('learn spark',W/2,1520,72);
highlight(228,1590,535,70);
text('ask mark for access to the spark course',W/2,1640,50);
cCaption('you need python, a terminal and docker.\neverything runs on your own machine.',1800,{size:38,color:GREY,maxW:1200});
signature();
