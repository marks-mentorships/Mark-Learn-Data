// size: 1500x2000
// out: comics/capstone/images/4-02-the-same-three-steps.png
// kit: tools/comic-kit.js
// Reader gets: Airflow runs the same three commands as tasks, and adds a clock, retries and a history.
cCaption('airflow is a program that starts other programs on time',130,{size:60,maxW:1100});
text('run_daily.py',330,306,44,'start');
// a hand pressing a key
rect(60,380,150,65);ell(105,322,80,50);rect(122,330,24,50,{fill:'#fff',fillStyle:'solid'});line(66,322,45,305);
rect(330,340,820,110);text('ingest, load, transform',740,412,46);arrow([[215,400],[265,395],[315,400]]);
text('the DAG homestay_daily',50,540,44,'start');
ell(125,640,110,110);line(125,640,125,595);line(125,640,139,616);text('every day, 01:00 UTC',50,745,38,'start');
[['ingest',420,230],['load',760,200],['transform',1070,280]].forEach(([n,x,w])=>{rect(x,590,w,100);text(n,x+w/2,655,44);});
arrow([[200,640],[300,630],[405,640]]);arrow([[660,640],[705,628],[750,640]]);arrow([[970,640],[1015,628],[1060,640]]);
text('starts itself',565,750,40,'middle',GREY);text('tries again',860,750,40,'middle',GREY);text('remembers every run',1210,750,40,'middle',GREY);
const ty=frame(30,790,1440,475,'editor','dags/homestay_daily.py');
highlight(70,ty+52+6*52-42,515,56);
[['BashOperator(',0],['task_id="ingest",',1],['bash_command="python -m pipeline.steps ingest --day {{ ds }}",',1],['cwd=STACK_DIR,',1],[')',0],['...',0],['ingest >> load >> transform',0]]
 .forEach(([s,d],i)=>text(s,80+d*40,ty+52+i*52,38,'start'));
const gy=1900,s=0.4,head=gy-790*s;
person(200,gy,{s,mood:'happy',look:1});person(1150,gy,{s,mood:'happy',look:-1});
text('an',200,gy+75,46);text('tuan',1150,gy+75,46);
cBubble('there is no SQL in it.',250,1394,{to:[202,head],size:44,maxW:270});
cBubble('good. the DAG only says when, and in what order.',990,1394,{to:[1146,head],size:44,maxW:680});
signature();
