// size: 2000x1125
// out: decks/analytics-stack/images/20-dag.png
// Reader gets: transforms form a dependency graph and run in order, so commissions can only start after revenue has finished.
text('the DAG: transforms run in order',1000,115,80);
const cy=[340,540,740], bh=130;
text('raw',230,235,44,'middle',GREY); text('clean',690,235,44,'middle',GREY); text('business logic',1425,235,44,'middle',GREY);
const names=['bookings','listings','payments'];
highlight(1520,455,440,170);                       // commissions, still waiting
names.forEach((n,i)=>{
  rect(60,cy[i]-bh/2,340,bh); text('raw.'+n,230,cy[i]+14,40);
  rect(520,cy[i]-bh/2,340,bh); text('stg_'+n,690,cy[i]+14,40);
  arrow([[400,cy[i]],[460,cy[i]+6],[515,cy[i]]],{strokeWidth:2.6});
  arrow([[860,cy[i]],[930,(cy[i]+540)/2+(i-1)*8],[1005,500+i*40]],{strokeWidth:2.6});
});
rect(1010,475,300,130); text("revenue",1160,555,48);
rect(1540,475,400,130); text('commissions',1740,555,48);
arrow([[1315,540],[1420,548],[1535,540]],{stroke:BLUE,strokeWidth:4});
text('then',1425,500,40);
text('waiting...',1740,665,40,'middle',GREY);
// run order under the graph
[[690,'1'],[1160,'2'],[1740,'3']].forEach(([x,n])=>{ell(x,915,80,80,{strokeWidth:2.6});text(n,x,930,48);});
text("run order",1160,1010,40,'middle',GREY);
// nightly schedule: clock + label
ell(150,920,110,110,{strokeWidth:3});line(150,920,150,875,{strokeWidth:3});line(150,920,180,935,{strokeWidth:3});
text("every night",150,1025,40);
signature();
