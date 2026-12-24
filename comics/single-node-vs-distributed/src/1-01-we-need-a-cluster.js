// size: 1500x2000
// out: comics/single-node-vs-distributed/images/1-01-we-need-a-cluster.png
// kit: tools/comic-kit.js
// kit: comics/single-node-vs-distributed/kit.js
// Reader gets: a cluster is a group of machines that work as one. Before you ask for one, ask what the single machine ran out of.
cCaption('what if we had 10 million bookings? our script opens them all at once.',130,{size:64,maxW:1200});
// papers pile up and fall off the desk
[[560,768,-4,'44'],[555,712,3,'45'],[568,656,-6,'46'],[552,600,5,'47'],[566,544,-3,'48'],[550,488,6,'49']].forEach(([x,y,a,l])=>snvPaper(x,y,230,52,a,l,38));
[[320,560,-28,'50'],[240,740,24,'51'],[1235,505,32,'52']].forEach(([x,y,a,l])=>snvPaper(x,y,170,52,a,l,38));
snvCore(880,800,1.6,'unsure');
snvDesk(400,800,700,330,{drawers:2});
highlight(735,376,390,72);text('out of memory',930,429,50);
// what is what
line(1112,812,1160,812,{strokeWidth:2.4});lines(['desk top:','memory'],1175,826,46,56);
line(352,1000,425,1000,{strokeWidth:2.4});lines(['drawers:','disk'],150,985,46,56);
line(990,690,1088,690,{strokeWidth:2.4});lines(['worker:','a core'],1105,680,46,56);
text('one desk is one machine, a node',W/2,1215,50);
const gy=1810,s=0.6,head=gy-790*s;
person(210,gy,{s,mood:'unsure',look:1});person(1270,gy,{s,pose:'think',look:-1});
cBubble('we need a cluster! many machines!',690,1405,{to:[268,head+75],size:50,maxW:480});
cBubble('wait. what exactly ran out?',850,1690,{to:[1215,head+110],size:50,maxW:480});
text('bao, sales',210,gy+62,44);text('an, analyst',1270,gy+62,44);
signature();
