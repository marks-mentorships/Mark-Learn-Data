// size: 2000x1125
// out: decks/analytics-stack/images/18-etl-vs-elt.png
// Reader gets: ETL transforms before loading; ELT loads raw data first and transforms inside the warehouse.
text('ETL vs ELT',1000,115,80);
const srcs=(y)=>['app db','ads','csv files'].forEach((s,i)=>{rect(290,y+i*64,230,56);text(s,405,y+i*64+40,38);});
// ETL lane
text('ETL',60,290,72,'start');
srcs(180);
arrow([[540,275],[650,262],[765,275]],{strokeWidth:3});
rect(780,180,420,190); text('staging server',990,245,44); text('T: transform',990,320,48);
arrow([[1215,275],[1320,262],[1412,275]],{strokeWidth:3});
cyl(1430,170,300,210); text('warehouse',1580,285,44); text('clean only',1580,340,38,'middle',GREY);
// ELT lane
text('ELT',60,590,72,'start');
srcs(470);
arrow([[540,565],[650,552],[765,565]],{strokeWidth:3});
// wide warehouse cylinder
const cx=780,cy=450,cw=1020,ch=330,e=70;
ell(cx+cw/2,cy+e/2,cw,e); line(cx,cy+e/2,cx,cy+ch-e/2); line(cx+cw,cy+e/2,cx+cw,cy+ch-e/2);
curve([[cx,cy+ch-e/2],[cx+cw*0.25,cy+ch-e*0.08],[cx+cw*0.5,cy+ch],[cx+cw*0.75,cy+ch-e*0.08],[cx+cw,cy+ch-e/2]]);
text('warehouse',1290,cy-16,44);
highlight(1215,565,150,150);
rect(820,545,250,190); text('raw tables',945,650,38);
arrow([[1080,640],[1145,630],[1210,640]],{strokeWidth:3});
text('T',1290,675,90);
arrow([[1370,640],[1435,630],[1500,640]],{strokeWidth:3});
rect(1510,545,260,190); text('clean tables',1640,650,38);
// why
text('why ELT won',60,945,56,'start');
lines(['cloud warehouses got cheap','dump first, transform later','analysts write the T in sql'],520,885,42,60);
signature();
