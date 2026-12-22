// size: 1500x2000
// out: comics/spark/images/1-10-more-or-fewer-pieces.png
// kit: tools/comic-kit.js
// Reader gets: `repartition` can raise or lower the number of partitions but moves the rows; `coalesce` only lowers it, by merging, without a full move.
cCaption('two ways to change the number of pieces',150,{size:64});
text('rdd.repartition(6)',375,340,48);text('rdd.coalesce(2)',1125,340,48);
line(750,310,750,1330,{strokeWidth:2,stroke:GREY});
const top3=[110,300,490];top3.forEach(x=>rect(x,420,150,120));
for(let i=0;i<6;i++)rect(50+i*112,840,90,120);
[[0,0],[0,2],[0,4],[1,1],[1,3],[1,5],[2,0],[2,3],[2,5]].forEach(([a,b])=>arrow([[top3[a]+75,550],[(top3[a]+75+95+b*112)/2,690],[95+b*112,830]],{strokeWidth:2.4}));
highlight(140,1035,470,58);
text('more or fewer.',375,1010,44);text('every row may move.',375,1078,44);
[['Hanoi, 40','Hanoi, 20'],['Da Nang, 30','Da Nang, 50'],['Hanoi, 60','Hoi An, 10']].forEach((r,i)=>{const [x,w]=[[775,195],[985,250],[1250,200]][i];
  rect(x,420,w,140);r.forEach((v,j)=>text(v,x+w/2,475+j*55,38));});
rect(775,830,220,300);['Hanoi, 40','Hanoi, 20'].forEach((v,j)=>text(v,885,950+j*60,38));
rect(1030,830,410,300);['Da Nang, 30','Da Nang, 50','Hanoi, 60','Hoi An, 10'].forEach((v,j)=>text(v,1235,900+j*62,38));
arrow([[872,575],[878,700],[885,815]]);
arrow([[1110,575],[1135,700],[1190,815]]);arrow([[1355,575],[1335,700],[1290,815]]);
text('fewer only.',1125,1210,44);text('pieces are merged.',1125,1275,44);
const gy=1900,s=0.58,head=gy-790*s;
person(1150,gy,{s,look:-1,mood:'happy'});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('going down? coalesce. moving rows costs time.',570,1500,{to:[1105,head],size:46,maxW:600});
cLabel('an',1195,gy-220);
signature();
