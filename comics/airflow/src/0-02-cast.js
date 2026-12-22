// size: 1500x2000
// out: comics/airflow/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: Who the five people are, and what each chapter is about.
cCaption('meet the team at a small homestay booking app in hanoi',180,{size:68,maxW:1200});
const gy=1130,s=0.5,head=gy-790*s;
const who=[[160,'linh','founder','happy'],[455,'tuan','engineer','neutral'],[750,'an','analyst','unsure'],[1045,'hoa','marketing','happy'],[1340,'bao','sales','neutral']];
who.forEach(([x,n,r,m])=>{person(x,gy,{s,mood:m,pose:n==='bao'?'wave':'rest'});text(n,x,gy+80,60);text(r,x,gy+135,42,'middle',GREY);});
cBubble('is my dashboard ready?',290,500,{to:[170,head],size:46,maxW:340});
cBubble('my scripts run at night. mostly.',820,490,{to:[755,head],size:46,maxW:400});
highlight(350,1380,500,78);
['1  the first dag','2  real systems, right dates','3  wait, choose, fail well','4  production'].forEach((l,i)=>text(l,380,1435+i*115,60,'start'));
signature();
