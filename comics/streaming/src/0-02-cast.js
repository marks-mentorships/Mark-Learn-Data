// size: 1500x2000
// out: comics/streaming/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who is in the story, and what the four chapters teach.
cCaption('the same homestay booking app in hanoi. now everybody wants the numbers sooner.',140,{size:62});
const gy=1150,s=0.55,head=gy-790*s;
[[170,'an','analyst',['reads the','events'],'happy'],[460,'tuan','engineer',['sends the','events'],'neutral'],[750,'linh','founder',['wants it','live'],'happy'],[1040,'hoa','marketing lead',['reads','revenue'],'neutral'],[1330,'bao','sales lead',['calls the','hosts'],'happy']].forEach(([x,n,r,d,mood])=>{
  person(x,gy,{s,mood});text(n,x,gy+80,56);text(r,x,gy+135,38,'middle',GREY);lines(d,x,gy+195,38,48,'middle',GREY);});
cBubble('can i see bookings as they happen?',920,388,{to:[755,head],size:44,maxW:420});
cBubble('we copy the table once a night. so, no.',345,525,{to:[180,head],size:42,maxW:520});
rect(150,1450,1200,430,{strokeWidth:3});
highlight(185,1490,830,70);
['1  every change, written down','2  many readers, one log','3  nothing lost, nothing twice','4  when did it happen?'].forEach((t,i)=>text(t,210,1540+i*100,52,'start'));
signature();
