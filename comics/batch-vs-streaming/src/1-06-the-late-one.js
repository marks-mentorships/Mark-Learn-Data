// size: 1500x2000
// out: comics/batch-vs-streaming/images/1-06-the-late-one.png
// kit: tools/comic-kit.js
// kit: comics/batch-vs-streaming/kit.js
// Reader gets: an event has two times: when it happened (event time) and when the program sees it (processing time). A late event belongs to an hour that the stream has already counted.
cCaption('and what if a phone has no signal, and an event comes two hours late?',150,{size:64,maxW:1200});
rect(200,330,1100,330,{strokeWidth:4});
text('booking 10, checked_in',750,405,54);line(240,435,1260,435,{strokeWidth:2.2});
highlight(245,466,1010,76);
text('it happened at 20:38',275,520,48,'start');text('event time',1225,520,48,'end');
text('it arrived at 22:38',275,610,48,'start');text('processing time',1225,610,48,'end');
arrow([[430,672],[330,760],[290,850]],{stroke:BLUE,strokeWidth:4});
text('it belongs here',395,790,46,'start');
arrow([[1100,672],[1180,760],[1215,850]],{strokeWidth:3,strokeLineDash:[14,12],disableMultiStroke:true});
text('it comes here',1165,790,46,'end');
text('the stream counts check-ins, one box per hour:',750,905,42,'middle',GREY);
[[60,'20:00 to 21:00','0','counted, closed'],[505,'21:00 to 22:00','0','counted, closed'],[950,'22:00 to 23:00','','open now']].forEach(([x,t,n,st],i)=>{
  rect(x,960,410,280,{strokeWidth:3.2});
  if(i<2)line(x-10,942,x+420,942,{strokeWidth:8});else line(x+412,950,x+470,840,{strokeWidth:8});
  text(t,x+205,1030,46);if(n)text(n,x+205,1140,96);else text('...',x+205,1130,80);text(st,x+205,1210,40,'middle',GREY);});
const gy=1840,s=0.66;
person(300,gy,{s,mood:'unsure',look:1});
cBubble('the box for 20:00 says 0.\ni must open it again\nand write 1.',860,1480,{to:[345,gy-790*s+34],size:48,maxW:800});
cLabel('tuan',300+80*s,gy-200*s);
lines(['late events can miss a batch too.','this one is in time for 6:00.'],600,1770,42,58,'start',GREY);
signature();
