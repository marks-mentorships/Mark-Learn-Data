// size: 1500x2000
// out: comics/spark/images/2-03-the-shuffle.png
// kit: tools/comic-kit.js
// Reader gets: a wide step needs rows with the same key together, so spark sends rows between partitions; that is a shuffle, and it is expensive.
const pBox=(x,y,w,h,title,rows,size=42)=>{rect(x,y,w,h,{strokeWidth:3});if(title)text(title,x+w/2,y+48,38,'middle',GREY);
  const y0=title?y+108:y+(h-(rows.length-1)*size*1.35)/2+size*0.32;rows.forEach((r,i)=>text(r,x+w/2,y0+i*size*1.35,size));};
const P=[['Hanoi, 40','Hanoi, 20'],['Da Nang, 30','Da Nang, 50'],['Hanoi, 60','Hoi An, 10']];

cCaption('now group the views by city. the same city must land in the same piece.',150,{size:60});
[130,570,1010].forEach((x,i)=>pBox(x,340,360,220,'partition '+(i+1),P[i]));
rect(40,665,1420,150,{strokeWidth:2.4,stroke:GREY});
highlight(408,707,234,70); text('shuffle',525,760,64);
pBox(130,910,360,220,'',['Hanoi 40','Hanoi 20','Hanoi 60']);
pBox(570,910,360,220,'',['Da Nang 30','Da Nang 50']);
pBox(1010,910,360,220,'',['Hoi An 10']);
arrow([[260,575],[260,740],[260,895]]);
arrow([[750,575],[750,740],[750,895]]);
arrow([[1100,575],[760,735],[420,895]],{stroke:BLUE,strokeWidth:3.6});
arrow([[1260,575],[1225,735],[1190,895]]);
// disk and network doodles on the band
cyl(75,680,80,85); text('disk',115,803,38,'middle',GREY);
[[1360,695],[1325,750],[1405,750]].forEach(([x,y])=>ell(x,y,28,28,{strokeWidth:2.4}));
line(1352,708,1333,737,{strokeWidth:2}); line(1368,708,1397,737,{strokeWidth:2}); line(1340,750,1390,750,{strokeWidth:2});
text('network',1360,803,38,'middle',GREY);
const gy=1900,s=0.52,head=gy-790*s;
person(280,gy,{s,mood:'unsure',look:1});
person(1220,gy,{s,pose:'think',look:-1});
cBubble('that writes to disk and uses the network.',420,1275,{to:[285,head],size:46,maxW:540});
cBubble('so this is the slow part. noted.',1070,1275,{to:[1215,head],size:46,maxW:480});
cLabel('tuan',330,gy-190); cLabel('an',1170,gy-190,{side:'left'});
signature();
