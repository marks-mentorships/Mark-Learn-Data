// size: 1500x2000
// out: comics/dashboards/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the free course is where you build this dashboard yourself.
text('the end',W/2,220,130);
text('reading about it is not enough. build it.',W/2,340,56);
frame(200,430,1100,300,'terminal');
lines(['$ cd learn_dashboards','$ uv run dashboards-learn'],260,590,48,80);
highlight(250,930,1000,70);
text('the course: dashboards and metrics',W/2,850,50);
text('marklearndata.com/courses/#dashboards',W/2,980,50);
text('10 stages, free, on your own computer.',W/2,1100,44,'middle',GREY);
text('the page shows how to install it.',W/2,1160,44,'middle',GREY);
const gy=1780,s=0.5;
[['linh',170],['tuan',460],['an',750],['hoa',1040],['bao',1330]].forEach(([n,x])=>{
  person(x,gy,{s,pose:n==='an'?'wave':'rest',mood:'happy'});text(n,x,gy+90,52);});
signature();
