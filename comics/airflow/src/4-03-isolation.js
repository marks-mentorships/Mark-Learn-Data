// size: 1500x2000
// out: comics/airflow/images/4-03-isolation.png
// kit: tools/comic-kit.js
// Reader gets: Tasks that need different library versions can each get their own environment, or a whole pod.
cCaption('the old report needs pandas 1. the new one needs pandas 2. they share one worker.',150,{size:60,maxW:1420});
rect(150,300,1200,190);text('one worker',750,350,40,'middle',GREY);
rect(210,375,380,85);text('pandas==1.5.3',400,432,44);
rect(910,375,380,85);text('pandas==2.0.3',1100,432,44);
arrow([[600,418],[650,418],[700,418]]);arrow([[900,418],[850,418],[800,418]]);
line(725,393,775,443,{strokeWidth:5});line(775,393,725,443,{strokeWidth:5});
rect(70,520,610,300);text('@task.virtualenv',375,575,44);
rect(275,600,200,80,{strokeWidth:2.4});text('one task',375,653,38);
text('own python packages,',375,740,40);text('built for the run',375,792,40);
rect(720,520,710,300,{strokeWidth:4});text('KubernetesPodOperator',1075,575,44);
text('own image, own memory,',1075,660,40);text('own pod',1075,712,40);text('slower to start',1075,785,40,'middle',GREY);
highlight(128,920,900,52);
frame(80,835,1340,285,'editor');
lines(['@task.virtualenv(requirements=["pandas==1.5.3"])','def old_report():','    import pandas as pd   # import inside the task','    ...'],140,962,40,42);
const gy=1880,s=0.55,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});person(1270,gy,{s,look:-1});
cBubble('each report gets its own pandas.',360,1265,{to:[240,head],size:44,maxW:420});
cBubble('and a pod if it needs its own machine rules.',1070,1265,{to:[1260,head],size:44,maxW:560});
cLabel('an',290,gy-190);cLabel('tuan',1210,gy-190,{side:'left'});
signature();
