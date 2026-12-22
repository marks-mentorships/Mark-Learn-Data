// size: 1500x2000
// out: comics/dbt/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who the five people are, and what each of the four chapters covers.
cCaption('the team at a small homestay booking app in hanoi',190,{size:70,maxW:1200});
['1  from scripts to a project','2  layers and tests','3  big tables, shared logic','4  into production'].forEach((s,i)=>text(s,420,500+i*90,46,'start'));
const gy=1600,s=0.5,head=gy-790*s;
const who=[[200,'linh','founder'],[475,'tuan','engineer'],[750,'an','analyst'],[1025,'hoa','marketing'],[1300,'bao','sales']];
who.forEach(([x],i)=>person(x,gy,{s,pose:i===0?'wave':i===2?'think':'rest',mood:i===2?'unsure':'happy'}));
highlight(715,gy+55,70,58);
who.forEach(([x,n,r])=>{text(n,x,gy+100,56);text(r,x,gy+160,40,'middle',GREY);});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('my sql works. i just have too many files of it.',750,990,{to:[750,head],size:48,maxW:660});
signature();
