// size: 1500x2000
// out: comics/airflow/images/4-06-limits.png
// kit: tools/comic-kit.js
// Reader gets: A dag can limit how many of its runs are active, and how many tasks run at once inside each run.
cCaption('bao pressed trigger five times. just to be sure.',150,{size:64});
text('city_report',750,310,46,'middle',GREY);
for(let i=0;i<5;i++){const x=60+i*280,on=i<2;
  rect(x,340,250,270,on?{}:{strokeLineDash:[14,12],disableMultiStroke:true});
  text('run '+(i+1),x+125,395,44);text(on?'running':'waiting',x+125,445,40,'middle',on?INK:GREY);}
for(let i=0;i<12;i++){const x=100+(i%4)*46,y=470+Math.floor(i/4)*44;
  rect(x,y,32,32,i<8?{fill:INK,fillStyle:'solid',strokeWidth:1.6,roughness:0.8}:{strokeWidth:2,roughness:0.8});}
highlight(183,818,385,48);
frame(80,640,680,400,'editor');
lines(['@dag(','    schedule=None,','    max_active_runs=2,','    max_active_tasks=8,',')','def city_report(): ...'],130,765,40,47);
text('at most 2 runs',790,859,40,'start',GREY);
text('at most 8 tasks in each run',790,906,40,'start',GREY);
text('2 runs x 8 tasks = never more than 16 at once',750,1100,44);
text('a backfill has its own limit: --max-active-runs',750,1155,38,'middle',GREY);
const gy=1885,s=0.5,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});person(1270,gy,{s,mood:'happy',look:-1});
cBubble('i clicked it five times. is that bad?',390,1300,{to:[240,head],size:44,maxW:440});
cBubble('not any more. two run, three wait.',1110,1300,{to:[1260,head],size:44,maxW:420});
cLabel('bao',290,gy-190);cLabel('an',1210,gy-190,{side:'left'});
signature();
