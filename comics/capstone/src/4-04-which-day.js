// size: 1500x2000
// out: comics/capstone/images/4-04-which-day.png
// kit: tools/comic-kit.js
// Reader gets: a day can be loaded only when it is over, so the run that starts on the 11th loads the 10th.
cCaption('at 01:00 on 11 january a run starts. which day does it load?',140,{size:60,maxW:1150});
highlight(250,410,500,70);
line(80,445,1420,445);
[[250,'10 jan'],[750,'11 jan'],[1250,'12 jan']].forEach(([x,n])=>{line(x,415,x,475,{strokeWidth:5});text(n,x,375,46);text('01:00',x,525,40,'middle',GREY);});
text('{{ ds }} = 2020-01-10',270,636,44);arrow([[250,592],[250,565],[250,538]]);
text('the run starts',750,636,44);arrow([[750,592],[750,565],[750,538]]);
text('schedule',60,740,44,'start');text('ds of the run that',930,690,40,'start');text('starts 11 january',930,740,40,'start');
line(50,765,1450,765);
text('CronDataIntervalTimetable("0 1 * * *",',60,840,38,'start');text('timezone="UTC")',140,895,38,'start');
text('2020-01-10',930,868,44,'start');line(1190,850,1210,875,{strokeWidth:6});line(1210,875,1250,825,{strokeWidth:6});
line(50,940,1450,940,{strokeWidth:2});
text('"0 1 * * *"',60,1020,38,'start');
text('2020-01-11',930,1020,44,'start');line(1190,985,1235,1030,{strokeWidth:6});line(1235,985,1190,1030,{strokeWidth:6});
text('the day has only begun',930,1085,40,'start');
cCaption('airflow 3. in airflow 2 the plain text gave the day before.',1200,{size:38,maxW:1300,color:GREY});
const gy=1900,s=0.42,head=gy-790*s;
person(280,gy,{s,pose:'think',look:1});person(1150,gy,{s,mood:'happy',look:-1});
text('an',280,gy+78,46);text('tuan',1150,gy+78,46);
cBubble('the 11th?',300,1350,{to:[282,head],size:48,maxW:340});
cBubble('the 11th is one hour old. load the 10th.',1030,1365,{to:[1145,head],size:46,maxW:500});
signature();
