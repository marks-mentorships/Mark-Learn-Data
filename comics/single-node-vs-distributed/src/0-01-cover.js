// size: 1500x2000
// out: comics/single-node-vs-distributed/images/0-01-cover.png
// kit: tools/comic-kit.js
// kit: comics/single-node-vs-distributed/kit.js
// Reader gets: a single node is one machine that does all the work. A distributed system is many machines that share it.
text('single node',W/2,220,150);text('vs distributed',W/2,385,150);
highlight(310,458,880,78);
text('one big desk, or many small ones?',W/2,513,54);
// one big desk
[[240,-3],[225,2],[245,-1],[232,3],[240,-2],[228,1],[238,-3]].forEach(([dx,a],i)=>snvPaper(dx+90,985-i*42,230,38,a));
[600,850,1100].forEach(x=>snvCore(x,1010,1.45));
snvDesk(150,1010,1200,300,{drawers:2});
// four small desks that talk to each other
[[60,0],[425,1],[790,2],[1155,3]].forEach(([x,i])=>{[0,1].forEach(k=>snvPaper(x+62,1640-k*26,96,24,k?-3:2));
  snvCore(x+185,1655,0.95);snvDesk(x,1655,285,170,{drawers:2});});
[[245,610],[610,975],[975,1340]].forEach(([a,b])=>{const m=(a+b)/2;arrow([[a+30,1450],[m,1405],[b-30,1450]],{strokeWidth:3});});
signature();
