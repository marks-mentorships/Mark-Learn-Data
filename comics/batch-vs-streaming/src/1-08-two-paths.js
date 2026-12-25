// size: 1500x2000
// out: comics/batch-vs-streaming/images/1-08-two-paths.png
// kit: tools/comic-kit.js
// kit: comics/batch-vs-streaming/kit.js
// Reader gets: lambda runs a stream for now and a batch for the correct number later, with two programs for one number. Kappa keeps the events and has one program: it plays them again when needed.
cCaption('can we have both?\nfast now, and corrected at night.',150,{size:64,maxW:1300});
// lambda: a stream and a batch, with a program each
rect(60,330,1380,640,{strokeWidth:3});
text('lambda: two paths',100,410,56,'start');
rect(100,610,200,110);text('the app',200,678,44);
arrow([[302,640],[370,590],[438,525]],{strokeWidth:3.2});arrow([[302,690],[370,745],[438,800]],{strokeWidth:3.2});
const a=bvTap(480,490,0.75);bvDrop(a[0],a[1]+45,14);
bvBucket(545,755,170,115,{handle:62,water:true});
arrow([[650,540],[672,535],[698,530]],{strokeWidth:3.2});arrow([[645,802],[668,802],[698,802]],{strokeWidth:3.2});
[[480,'program 1'],[755,'program 2']].forEach(([y,t])=>{rect(705,y,265,95);text(t,837,y+62,46);});
arrow([[975,527],[1010,527],[1050,540]],{strokeWidth:3.2});arrow([[975,802],[1010,802],[1050,785]],{strokeWidth:3.2});
frame(1060,450,340,420);
text('today',1230,585,42,'middle',GREY);text('so far',1230,645,52);line(1090,690,1370,690,{strokeWidth:2});text('until yesterday',1230,750,42,'middle',GREY);text('corrected',1230,815,52);
lines(['a rule, for example:','leave out cancelled stays.'],100,895,38,46,'start',GREY);
highlight(630,895,740,64);
text('usually every rule is written twice.',1000,942,44);
// kappa: one stream, and the events are kept
rect(60,1010,1380,560,{strokeWidth:3});
text('kappa: one path',100,1090,56,'start');
rect(100,1230,200,110);text('the app',200,1298,44);
arrow([[302,1285],[330,1283],[360,1285]],{strokeWidth:3.2});
cyl(370,1180,230,210,{curveFitting:1});text('all events,',485,1290,40);text('kept',485,1335,40);
const b=bvTap(660,1230,0.75,{pipe:56});bvDrop(b[0],b[1]+45,14);
arrow([[815,1282],[828,1282],[848,1282]],{strokeWidth:3.2});
rect(855,1235,210,95);text('program',960,1297,44);
arrow([[1070,1282],[1090,1280],[1112,1282]],{strokeWidth:3.2});
frame(1120,1140,280,250);text('so far',1260,1262,46);text('played again:',1260,1318,38,'middle',GREY);text('corrected',1260,1366,46);
arrow([[955,1340],[925,1440],[760,1475],[560,1455],[490,1402]],{strokeWidth:3.2});
text('a new rule? start again from the first event.',740,1535,44);
text('lambda and kappa are only names.',800,1925,40,'middle',GREY);
const gy=1925,s=0.42,head=gy-790*s;
person(180,gy,{s,look:1,mood:'happy'});cLabel('tuan',215,gy-60,{size:42});
cBubble('one program is easier. but playing a year\nof events again takes a while.',800,1740,{to:[222,head+50],size:42,maxW:900});
signature();
