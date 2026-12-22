// size: 1500x2000
// out: comics/airflow/images/2-03-operators.png
// kit: tools/comic-kit.js
// Reader gets: An operator is a ready-made task, and there are three kinds: do something, move data, wait.
cCaption('an does not have to write every task. airflow ships with ready-made ones.',140,{size:62,maxW:1200});
[[60,'action:','do something',['BashOperator','PythonOperator']],[530,'transfer:','move data',['S3ToGCSOperator']],[1000,'sensor:','wait for something',['FileSensor']]].forEach(([x,a,b,ops])=>{
  rect(x,320,440,500);text(a,x+220,385,48);text(b,x+220,440,40);
  ops.forEach((o,i)=>text(o,x+220,720+i*55,40));});
// terminal
rect(170,490,220,150); line(170,525,390,525,{strokeWidth:2}); text('$ _',200,595,50,'start');
// two buckets
const bucket=x=>{line(x,510,x+25,630);line(x+25,630,x+85,630);line(x+85,630,x+110,510);ell(x+55,510,110,30);};
bucket(560); bucket(830); arrow([[690,570],[750,550],[815,570]],{strokeWidth:3});
// eye and file
curve([[1035,565],[1100,515],[1170,565]]); curve([[1035,565],[1100,615],[1170,565]]);
ell(1102,565,38,38,{fill:INK,fillStyle:'solid'});
rect(1260,495,110,145); [530,560,590].forEach(y=>line(1280,y,1350,y,{strokeWidth:2,stroke:GREY}));
const yc=frame(160,870,1180,360,'editor');
highlight(349,yc+22,283,54);
lines(['hello = BashOperator(','    task_id="hello",','    bash_command=\'echo "Hello from Bash"\',',')'],220,yc+62,42,62);
text('@task is a PythonOperator in short form',W/2,1295,42,'middle',GREY);
const gy=1900,s=0.55,head=gy-790*s;
person(1150,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('an',1205,gy-200);
cBubble('so my @task functions were operators all along.',620,1500,{to:[1105,head+10],size:46,maxW:500});
signature();
