// size: 1500x2000
// out: comics/terraform/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who is in the story, and what the four chapters teach.
cCaption('the same homestay booking app in hanoi. a new thing to learn.',190,{size:68,maxW:1200});
const gy=1260,s=0.55,head=gy-790*s;
const who=[[170,'an','analyst','writes it down','happy'],[460,'tuan','engineer','built the app','happy'],[750,'linh','founder','asks questions','neutral'],[1040,'hoa','marketing lead','edits the list','happy'],[1330,'bao','sales lead','clicked once','neutral']];
who.forEach(([x,n,r,d,m],i)=>{person(x,gy,{s,mood:m,pose:i===2?'think':'rest'});
  text(n,x,gy+95,56);text(r,x,gy+150,38,'middle',GREY);text(d,x,gy+205,38,'middle',GREY);});
cBubble('we have so many things online. who keeps track?',350,560,{to:[175,head],size:46,maxW:400});
cBubble('a text file can.',900,730,{to:[485,head-5],size:46,maxW:400});
rect(250,1550,1000,340);
highlight(300,1590,400,60);
['1  write it down','2  what terraform remembers','3  build something real','4  not alone anymore'].forEach((s,i)=>text(s,320,1638+i*72,50,'start'));
signature();
