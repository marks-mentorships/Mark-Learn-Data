// size: 1500x2000
// out: comics/airflow/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: The story is over, and the reader can build these dags in the Airflow course by asking Mark for access.
cCaption('you have seen every idea once. now build them yourself.',150,{size:64});
text('the end',750,500,150);
rect(150,600,1200,340);
lines(['the airflow course: write each of','these dags on your own machine','and check them as you go'],750,710,52,80,'middle');
highlight(228,1005,535,80);
text('ask Mark for access to the Airflow course',750,1062,48);
const gy=1870,s=0.68,head=gy-790*s;
person(420,gy,{s,pose:'wave',mood:'happy'});
cBubble("start with first_dag. it's five minutes of python.",990,1360,{to:[455,head],size:48,maxW:500});
text('an',420,gy+85,54);
signature();
