// size: 1500x2000
// out: comics/dbt/images/1-03-the-t-in-elt.png
// kit: tools/comic-kit.js
// Reader gets: in extract, load, transform, dbt does only the transform step, with SQL inside the warehouse, and that step is an's job.
cCaption('tuan knows a tool for this. it does one job: the T in ELT.',160,{size:64,maxW:1250});
// warehouse outline around the load result and T
rect(505,400,955,520,{strokeWidth:2.4,stroke:GREY});text('warehouse',982,465,44,'middle',GREY);
highlight(1055,515,340,75);
[[50,'E extract',['app db','payment company']],[540,'L load',['raw tables']],[1030,'T transform',['clean tables']]].forEach(([x,h,ls])=>{
  rect(x,500,390,300,{strokeWidth:3});text(h,x+195,570,52);line(x+30,610,x+360,610,{strokeWidth:2});
  lines(ls,x+195,690,42,60,'middle');});
arrow([[445,650],[490,635],[532,650]]);arrow([[935,650],[980,635],[1022,650]]);
line(70,950,900,950,{strokeWidth:2.4});text('tuan\u2019s job',485,1005,48);
line(1040,950,1420,950,{strokeWidth:2.4});text('an\u2019s job, with dbt',1225,1005,48);
text('this job is called analytics engineer',1440,1055,38,'end',GREY);
text('the tool finds, orders and runs an\u2019s sql',750,1110,40,'middle',GREY);
const gy=1890,s=0.48,head=gy-790*s;
person(250,gy,{s,pose:'rest',mood:'happy',look:1});
person(1250,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('i bring the raw data in. dbt never does that part.',390,1290,{to:[255,head],size:44,maxW:500});
cBubble('and i turn it into tables people can use. in sql.',1110,1290,{to:[1245,head],size:44,maxW:500});
cLabel('tuan',250-70*s,gy-380*s,{side:'left'});
cLabel('an',1250+70*s,gy-380*s);
signature();
