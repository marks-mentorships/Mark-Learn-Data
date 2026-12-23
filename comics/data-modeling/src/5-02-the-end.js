// size: 1500x2000
// out: comics/data-modeling/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the free course is where you build these tables yourself.
text('the end',W/2,260,130);
cCaption('you have seen the star. now build one.',390,{size:56});
const c=frame(100,520,1300,540,'browser');
highlight(215,c+220,1070,74);
text('the course: data modeling',750,c+140,50);
text('marklearndata.com/courses/#data-modeling',750,c+272,50);
text('10 stages, 36 exercises, on your own computer. free.',750,c+390,44,'middle',GREY);
const gy=1720,s=0.5;
[['linh',190],['tuan',470],['an',750],['hoa',1030],['bao',1310]].forEach(([n,x])=>{person(x,gy,{s,pose:n==='an'?'wave':'rest',mood:'happy'});text(n,x,gy+90,52);});
signature();
