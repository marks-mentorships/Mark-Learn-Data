// size: 1500x2000
// out: comics/extract-vs-live/images/1-06-count-the-queries.png
// kit: tools/comic-kit.js
// Reader gets: ten people who each open a page with five charts send about 50 queries. Each click on a filter sends about five more.
cCaption('ten people open the live page.\nit has five charts.',140,{size:64});
const col=i=>310+i*122;
for(let i=0;i<10;i++){person(col(i),520,{s:0.26,mood:['happy','neutral'][i%2],look:i<5?1:-1});
  for(let j=0;j<5;j++){const y=580+j*92;rect(col(i)-48,y,96,62,{strokeWidth:2.6});text('SQL',col(i),y+45,38);}}
for(let j=0;j<5;j++)text('chart '+(j+1),60,625+j*92,44,'start');
// all of them go down one way
line(262,1050,650,1160,{strokeWidth:3.4});line(1456,1050,850,1160,{strokeWidth:3.4});
line(650,1160,650,1200,{strokeWidth:3.4});line(850,1160,850,1200,{strokeWidth:3.4});
highlight(478,1222,544,96);text('about 50 queries',W/2,1290,60);
arrow([[750,1335],[747,1385],[750,1450]],{strokeWidth:5});
cyl(570,1400,360,330,{strokeWidth:3.6});text('warehouse',W/2,1610,54);
// and the other way
lines(['one click on Hanoi:','five charts ask again.'],60,1430,46,64);
lines(['with an extract:','no query per click,','only the copy at 6:00.'],970,1430,46,64);
lines(['a chart can send more than one query.','a repeated query may get a stored answer.'],60,1850,42,58,'start',GREY);
signature();
