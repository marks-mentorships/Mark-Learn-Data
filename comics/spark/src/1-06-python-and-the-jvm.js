// size: 1500x2000
// out: comics/spark/images/1-06-python-and-the-jvm.png
// kit: tools/comic-kit.js
// Reader gets: pyspark is python talking to spark’s engine, which runs in a separate java process.
cCaption('an writes python, but spark\u2019s engine runs in a java process',150,{size:64});
rect(70,400,500,500);text('python process',320,480,52);
rect(190,560,260,270,{strokeWidth:2.6});[620,660,700].forEach(y=>line(225,y,415,y,{strokeWidth:2}));text('your script',320,790,42);
rect(930,400,500,500);text('JVM process',1180,480,52);
rect(980,620,400,150,{strokeWidth:2.6});text('spark\u2019s engine',1180,710,48);
highlight(685,570,130,66);
text('Py4J',750,620,52);
arrow([[750,670],[840,668],[920,670]]);arrow([[750,670],[660,672],[580,670]]);
cCaption('small messages: cheap. big python objects: slow.',1010,{size:46,color:GREY});
const gy=1890,s=0.56,head=gy-790*s;
person(300,gy,{s,look:1});person(1180,gy,{s,look:-1,mood:'happy'});
cBubble('so my python sends orders?',370,1220,{to:[310,head],size:48,maxW:420});
cBubble('yes. keep the orders small, and leave big data on spark\u2019s side.',1040,1220,{to:[1170,head],size:46,maxW:560});
cLabel('an',255,gy-230,{side:'left'});cLabel('tuan',1225,gy-230);
signature();
