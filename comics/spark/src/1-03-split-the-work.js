// size: 1500x2000
// out: comics/spark/images/1-03-split-the-work.png
// kit: tools/comic-kit.js
// Reader gets: the old idea, mapreduce, splits the work and then combines it; spark keeps the idea but holds data in memory between steps where it can.
cCaption('an old idea helps: split the work, then combine the results',150,{size:64});
text('mapreduce (2004)',80,410,50,'start');
const box=(x,y,w,t)=>{rect(x,y,w,130);text(t,x+w/2,y+80,42);};
const disk=(x,y)=>{cyl(x,y-10,140,150);text('disk',x+70,y+100,42);};
box(60,470,170,'map');disk(320,470);box(550,470,190,'reduce');disk(830,470);box(1060,470,370,'next job');
[[240,310],[470,540],[750,820],[980,1050]].forEach(([a,b])=>arrow([[a,535],[(a+b)/2,533],[b,535]]));
text('spark',80,820,50,'start');
highlight(400,860,200,62);
box(100,880,260,'step 1');box(620,880,260,'step 2');box(1140,880,260,'step 3');
text('memory',500,910,46);text('memory',1010,910,46);
[[375,605],[895,1125]].forEach(([a,b])=>arrow([[a,945],[(a+b)/2,943],[b,945]]));
const gy=1890,s=0.58,head=gy-790*s;
person(330,gy,{s,look:1});person(1150,gy,{s,look:-1,mood:'happy'});
cBubble('mapreduce wrote to disk after every step.',420,1180,{to:[340,head],size:46,maxW:480});
cBubble('and spark keeps data in memory when it can.',1070,1180,{to:[1140,head],size:46,maxW:480});
cLabel('tuan',285,gy-240,{side:'left'});cLabel('an',1200,gy-240);
signature();
