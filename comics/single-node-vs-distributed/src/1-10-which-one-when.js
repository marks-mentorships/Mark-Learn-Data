// size: 1500x2000
// out: comics/single-node-vs-distributed/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/single-node-vs-distributed/kit.js
// Reader gets: stay on a single node while the work fits its disk and your deadline. Then scale up. Go distributed when one machine is too small or too slow, or too many people ask at once.
cCaption('start with one desk. add desks only when you must.',130,{size:64,maxW:1200});
const card=(y,name,sub,why)=>{rect(60,y,1380,345,{strokeWidth:3.2});text(name,610,y+82,62,'start');if(sub)text(sub,1405,y+80,46,'end');
  text('take this when',610,y+142,42,'start',GREY);why.forEach((l,i)=>text(l,610,y+207+i*62,47,'start'));};
highlight(598,322,340,78);
card(300,'single node','start here',['the data fits on its disk, and','the answer comes in time.']);
snvPaper(255,480,80,28,2);snvCore(350,500,0.9);snvDesk(200,500,250,115,{drawers:1});
card(675,'a bigger node','scale up',['you need more speed or space,','and a bigger machine exists.']);
snvPaper(130,853,80,28,2);[215,310,405,500].forEach(x=>snvCore(x,875,0.62));snvDesk(85,875,475,115,{drawers:1});
card(1050,'distributed','scale out',['it is too big or too slow for one,','or too many people ask at once.']);
[[95,1172],[345,1172],[95,1320],[345,1320]].forEach(([x,y])=>{snvCore(x+130,y,0.5);snvDesk(x,y,205,48,{drawers:1,pw:70});});
const gy=1880,s=0.55,head=gy-790*s;
person(230,gy,{s,look:1,mood:'happy'});
cBubble('a cloud warehouse? then somebody runs the many desks for you.',790,1630,{to:[280,head+75],size:50,maxW:600});
cLabel('an',280,gy-150*s);
signature();
