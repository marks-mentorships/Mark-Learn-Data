// size: 1500x2000
// out: comics/ingestion/images/4-03-append-replace-merge.png
// kit: tools/comic-kit.js
// Reader gets: one setting says what happens to the rows already there, and the default simply adds.
cCaption('an loads day 1, then day 3. one setting changes the result.',140,{size:62,maxW:1100});
text('write_disposition=',750,400,64);
[[270,'"append"'],[750,'"replace"'],[1230,'"merge"']].forEach(([x,n])=>{
  arrow([[750+(x-750)*0.3,430],[750+(x-750)*0.75,470],[x,525]]);
  text(n,x,600,52);
  rect(x-215,640,430,190); line(x-215,710,x+215,710,{strokeWidth:2.4}); text('bookings',x,690,38);});
text('1067 rows',270,790,54); text('567 rows',750,790,54); text('570 rows',1230,790,54);
ell(270,773,350,100,{stroke:BLUE,strokeWidth:3.6});
lines(['adds below.','this is the default.'],270,920,40,58,'middle');
lines(['old rows out,','new rows in.'],750,920,40,58,'middle');
highlight(1070,1005,325,56);
lines(['updates and inserts.','needs','primary_key="id".'],1230,920,40,60,'middle');
lines(['3 deleted bookings','are still in it'],1230,1170,38,52,'middle',GREY);
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('the default doubles my rows. good to know today, not on friday.',890,1420,{to:[350,head],size:48,maxW:580});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
