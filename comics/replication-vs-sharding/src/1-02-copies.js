// size: 1500x2000
// out: comics/replication-vs-sharding/images/1-02-copies.png
// kit: tools/comic-kit.js
// kit: comics/replication-vs-sharding/kit.js
// Reader gets: replication keeps a full copy of the data on other machines. The main database (the primary) takes the changes, and the copies (read replicas) answer the questions.
cCaption('too many questions? use replication:\ncopy the whole notebook.',150,{size:64,maxW:1300});
const pg=(x,y,w,h,t)=>{const b=rvBook(x,y,w,h,{title:t,size:46});text('guest 5',x+w/2+8,b+52,42,'middle',GREY);
  [[11],[44],[148]].forEach(([k],i)=>{text('booking '+k,x+w*0.24,b+108+i*52,46,'start');});text('...',x+w*0.24,b+246,46,'start',GREY);};
// left: the main database and its ten changes
text('10 changes',255,470,50);rvTower(166,590,10,0,{cols:5,s:30,gap:7});
arrow([[255,605],[255,630],[255,670]],{strokeWidth:3.2});
pg(80,690,350,340,'main database');
// middle: the photocopier
rvCopier(560,840,270);
arrow([[455,900],[500,900],[545,900]],{strokeWidth:3.2});
arrow([[850,850],[900,800],[960,660]],{strokeWidth:3.2});arrow([[850,970],[900,1010],[960,1130]],{strokeWidth:3.2});
// right: two copies, thirty questions each
[[430,'copy 1'],[1040,'copy 2']].forEach(([y,t])=>{pg(1000,y,350,340,t);
  rvTower(998,y+510,0,30,{cols:10,s:29,gap:7});text('30 questions',1175,y+555,44);});
highlight(82,1130,335,72);
text('read replica',105,1183,50,'start');
lines(['a copy that only','answers questions'],105,1252,46,60);
const gy=1870,s=0.62,head=gy-790*s;
person(230,gy,{s,look:1,mood:'happy'});cLabel('tuan',285,gy-120);
cBubble('i write down each change once. the photocopier takes it to the others.',665,1520,{to:[265,head+20],size:46,maxW:460});
lines(['how late can a copy be? see the comic','"ACID vs eventual consistency".'],440,1835,38,50,'start',GREY);
signature();
