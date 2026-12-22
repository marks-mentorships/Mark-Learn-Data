// size: 1500x2000
// out: comics/spark/images/3-10-cache.png
// kit: tools/comic-kit.js
// Reader gets: without a cache spark redoes the work for every action; cache() keeps the result after the first action.
cCaption('an counts the hoi an views twice.\nwithout a cache, spark reads the log twice.',150,{size:60,maxW:1400});
frame(60,270,1380,440,'editor');
highlight(90,562,930,56);
lines(['hoi_an = events.filter(events.city == "Hoi An")','hoi_an.cache()','hoi_an.count()','hoi_an.count()','hoi_an.unpersist()'],105,410,40,64);
lines(['# nothing is stored yet','# reads the log, keeps the rows','# uses the kept rows','# gives the memory back'],590,474,40,64);
const files=(x,c)=>[2,1,0].forEach(i=>{rect(x+i*22,860-i*22,150,180,{stroke:c,fill:'#fff',fillStyle:'solid',strokeWidth:2.8});if(!i)text('log',x+75,965,44,'middle',c);});
const mem=x=>{rect(x,850,220,190,{strokeWidth:3.2});text('memory',x+110,915,44);[950,980,1010].forEach(y=>line(x+40,y,x+180,y,{strokeWidth:2.2}));};
text('first count',300,775,48);files(80,INK);arrow([[290,940],[350,940],[410,940]]);mem(430);
line(745,750,745,1060,{stroke:GREY,strokeWidth:2});
text('next count',1130,775,48);files(850,GREY);mem(1180);
const gy=1860,s=0.55,head=gy-790*s;
person(300,gy,{s,mood:'neutral',look:1}); person(1200,gy,{s,mood:'neutral',look:-1});
cLabel('tuan',250,gy-200,{side:'left'}); cLabel('an',1250,gy-200);

cBubble('why not cache everything?',300,1200,{to:[305,head-8],size:44,maxW:420});
cBubble('memory is small. i cache only what i use more than once.',1040,1200,{to:[1195,head-8],size:44,maxW:680});
signature();
