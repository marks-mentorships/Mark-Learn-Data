// size: 1500x2000
// out: comics/spark/images/3-04-spark-submit.png
// kit: tools/comic-kit.js
// Reader gets: spark-submit sends a script to the cluster, and the history server keeps a record of the finished job under its app name.
cCaption('the first job is a tiny test: add up the numbers from 1 to 100',150,{size:60,maxW:1200});
frame(50,300,1400,350,'terminal');
highlight(80,572,460,54);
lines(['$ docker exec -it spark-master \\','    /opt/spark/bin/spark-submit \\','    /opt/spark/work-dir/exercises/stage1/spark_submit.py','Sum of 1..100 = 5050'],95,430,44,62);
lines(['the script\u2019s master:','spark://spark-master:7077'],1420,430,38,52,'end',GREY);
frame(250,720,1000,330,'browser','localhost:18080');
text('history server',750,860,50);line(300,890,1200,890,{strokeWidth:2});
rect(300,920,900,85,{strokeWidth:2.4});text('learn-spark-submit',340,978,44,'start');text('completed',1160,978,44,'end');
arrow([[95,660],[80,850],[150,950],[288,962]],{stroke:BLUE,strokeWidth:3.4});
const gy=1860,s=0.55,head=gy-790*s;
person(300,gy,{s,mood:'neutral',look:1}); person(1200,gy,{s,mood:'happy',look:-1});
cLabel('tuan',250,gy-200,{side:'left'}); cLabel('an',1250,gy-200);

cBubble('the job is over. where did it go?',370,1200,{to:[305,head-8],size:46,maxW:520});
cBubble('its log stays here, under the app name.',1100,1200,{to:[1195,head-8],size:46,maxW:520});
signature();
