// size: 1500x2000
// out: comics/spark/images/3-09-read-less.png
// kit: tools/comic-kit.js
// Reader gets: spark's optimizer, catalyst, reads only the columns you use and gives your filter to the file reader, so it can skip chunks that cannot match.
cCaption('an writes the query. spark\u2019s optimizer,\ncatalyst, finds a way to read less.',140,{size:60,maxW:1400});
frame(150,270,1200,350,'editor');
lines(['longer = (events','    .filter(events.seconds > 40)','    .select("city", "seconds"))','longer.explain("formatted")'],200,400,44,60);
highlight(50,750,835,56);
lines(['PushedFilters: [IsNotNull(seconds), GreaterThan(seconds,40)]','ReadSchema: struct<city:string,seconds:int>'],65,710,40,80);
// file grid
const cols=['city','seconds','device','event_type'],gx=330,cw=[200,220,220,260];let x=gx;
cols.forEach((c,i)=>{const col=i<2?INK:GREY;rect(x,850,cw[i],300,{stroke:col,strokeWidth:2.8});line(x,920,x+cw[i],920,{stroke:col,strokeWidth:2.2});text(c,x+cw[i]/2,900,40,'middle',col);
  [970,1030,1090].forEach(y=>line(x+35,y,x+cw[i]-35,y,{stroke:col,strokeWidth:2.2}));
  if(i>1){line(x+15,935,x+cw[i]-15,1135,{stroke:GREY});line(x+cw[i]-15,935,x+15,1135,{stroke:GREY});}x+=cw[i];});
text('only 2 columns are read',540,1205,40);
lines(['the filter goes','to the reader'],900,440,40,50,'start',GREY);
const gy=1890,s=0.56,head=gy-790*s;
person(350,gy,{s,mood:'happy',look:1});cLabel('an',300,gy-200,{side:'left'});
rc.getDefaultOptions().curveFitting=1; // full-size oval, so the sideways tail meets it
cBubble('the cheapest data is the data you never read.',800,1352,{to:[370,head-6],size:48,maxW:640});
signature();
