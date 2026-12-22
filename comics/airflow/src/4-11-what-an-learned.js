// size: 1500x2000
// out: comics/airflow/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: The five ideas of chapter 4 in one place.
text('chapter 4',W/2,125,44,'middle',GREY);
cCaption('what an learned',220,{size:80});
rect(80,320,1340,820);
highlight(172,540,705,75);
['celery: more machines take tasks from a queue','pools protect shared systems','limits stop one dag from taking everything','long waits belong to the triggerer','test the logic, then read the logs']
  .forEach((t,i)=>{const y=450+i*145;ell(145,y-15,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1.5});text(t,185,y,48,'start');});
const gy=1820,s=0.65,head=gy-790*s;
person(500,gy,{s,pose:'wave',mood:'happy'});
cBubble('i sleep at night now. so do the scripts.',1000,1380,{to:[530,head],size:48,maxW:460});
text('an',500,gy+90,56);
signature();
