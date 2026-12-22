// size: 1500x2000
// out: comics/airflow/images/4-05-slots-and-priority.png
// kit: tools/comic-kit.js
// Reader gets: A heavy task can take more than one slot, and priority decides who goes first when tasks wait.
cCaption('one task is heavy and must go first. the other one can wait.',140,{size:62});
text('first',80,340,46,'start',GREY);
rect(230,300,640,190);line(550,300,550,490,{strokeWidth:2,stroke:GREY,strokeLineDash:[10,10],disableMultiStroke:true});
rect(250,325,600,140,{fill:'#fff',fillStyle:'solid'});text('full_export',550,385,46);
text('takes 2 slots',400,445,38);text('priority 10',745,445,38);
rect(1000,325,400,140,{strokeLineDash:[14,12],disableMultiStroke:true});text('quick_check',1200,385,46);text('waiting',1200,440,38,'middle',GREY);
text('then',80,610,46,'start',GREY);
rect(230,540,640,170);line(550,540,550,710,{strokeWidth:2.4});
text('quick_check',390,615,46);text('1 slot, priority 1',390,675,38);
text('empty',710,640,40,'middle',GREY);
text('priority orders the line. it does not add slots',750,775,40,'middle',GREY);
frame(80,805,1340,290,'editor');
highlight(885,893,345,44);
lines(['@task(pool="app_db_pool", pool_slots=2, priority_weight=10)','def full_export(): ...'],130,925,40,45);
lines(['@task(pool="app_db_pool")','def quick_check(): ...'],130,1025,40,45);
const gy=1885,s=0.5,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});person(1270,gy,{s,mood:'happy',look:-1});
cBubble('why is quick_check waiting?',310,1260,{to:[240,head],size:44,maxW:330});
cBubble('full_export has the higher number, and needs both slots.',1010,1260,{to:[1260,head],size:44,maxW:620});
cLabel('bao',290,gy-180);cLabel('an',1210,gy-180,{side:'left'});
signature();
