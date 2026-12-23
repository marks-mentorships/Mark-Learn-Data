// size: 1500x2000
// out: comics/ingestion/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the free course is where you build this pipeline yourself.
text('the end',750,360,130);
cCaption('now build the pipeline yourself.',500,{size:56});
const gy=1150,s=0.5;
[['linh',190],['tuan',470],['an',750],['hoa',1030],['bao',1310]].forEach(([n,x],i)=>{
  person(x,gy,{s,mood:'happy',pose:n==='an'?'wave':'rest',look:i<2?1:i>2?-1:0});text(n,x,gy+75,48);});
text('the course: learn data ingestion',750,1390,50);
highlight(235,1445,1030,70);
text('https://marklearndata.com/courses/#ingestion',750,1495,46);
lines(['9 stages, on your own computer. no account, no docker.','you need some SQL, some python and a terminal.'],750,1630,38,62,'middle',GREY);
signature();
