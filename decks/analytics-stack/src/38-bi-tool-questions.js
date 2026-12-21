// size: 2000x1125
// out: decks/analytics-stack/images/38-bi-tool-questions.png
// Reader gets: five yes/no-style questions to hold against any BI tool, and the one that matters most is whether it has a modeling layer.
text('five questions for any BI tool',1000,115,80);

// violet behind question 4, drawn first
highlight(335,712,650,76);

// the blank tool to test
frame(40,300,290,260,'browser','');
text('?',185,480,130);
text('any BI tool',185,630,46);
arrow([[200,665],[230,720],[200,790]],{strokeWidth:2.6});
text('hold the list',185,850,40,'middle',GREY);
text('up to it',185,900,40,'middle',GREY);

const qs=[
 ['1. does it speak SQL?',['SQL','write queries'],['drag-and-drop','only']],
 ['2. where does the data live?',['its own store',''],['your warehouse','']],
 ['3. who does the work?',['your laptop','in-memory'],['the warehouse','in-database']],
 ['4. does it have a modeling layer?',['yes','logic defined once'],['no','logic copied per report']],
 ['5. built for ETL or ELT?',['ETL','clean before loading'],['ELT','transform in warehouse']],
];
const ans=(x,y,a)=>{rect(x,y,470,110,{strokeWidth:2.6});
  if(a[1]){text(a[0],x+235,y+48,42);text(a[1],x+235,y+92,38,'middle',GREY);}
  else text(a[0],x+235,y+68,44);};
qs.forEach((q,i)=>{const y=215+i*162;
  text(q[0],355,y+68,40,'start');
  ans(1010,y,q[1]); ans(1500,y,q[2]);});
signature();
