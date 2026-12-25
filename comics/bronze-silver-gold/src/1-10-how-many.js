// size: 1500x2000
// out: comics/bronze-silver-gold/images/1-10-how-many.png
// kit: tools/comic-kit.js
// Reader gets: three layers are a habit, not a law. A layer that only copies a table under a new name is one more thing to run. Use the names of your team's tool.
cCaption('three is a habit, not a law. every shelf needs a job.',130,{size:62,maxW:1000});
// a small rack with n shelves and one box on each
const mini=(y,n)=>{const st=290/n;[120,410].forEach(px=>line(px,y+25,px,y+345,{strokeWidth:4}));
  for(let i=1;i<=n;i++){const by=y+30+i*st;line(100,by,430,by,{strokeWidth:5});const bh=Math.min(62,st-22);rect(195,by-bh-4,140,bh,{strokeWidth:2.6});}};
const card=(y,n,name,why)=>{rect(60,y,1380,355,{strokeWidth:3.2});mini(y,n);text(name,510,y+92,60,'start');text('take this when',510,y+158,42,'start',GREY);lines(why,510,y+228,48,66);};
highlight(495,704,545,80);
card(285,2,'bronze, gold',['one small source is clean already,','and few people ask.']);
card(672,3,'bronze, silver, gold',['several sources meet, or the','rows are messy.']);text('start here',1405,764,46,'end');
card(1059,4,'four or more',['one step is too long to read, or','some teams need their own gold.']);
const gy=1835,k=0.46;
person(130,gy,{s:k,look:1});cLabel('tuan',165,gy-40);
person(1345,gy,{s:k,look:-1,mood:'happy'});cLabel('an',1310,gy-40,{side:'left'});
cBubble('a shelf that only copies a table? leave it out.',508,1610,{to:[176,gy-325],size:44,maxW:400});
cBubble('and use the names of your team\u2019s tool.',1020,1650,{to:[1306,gy-335],size:42,maxW:310});
signature();
