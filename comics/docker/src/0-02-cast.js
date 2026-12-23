// size: 1500x2000
// out: comics/docker/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who is in the story, and what the four chapters teach.
cCaption('the same homestay booking app in hanoi. more laptops, more trouble.',150,{size:64,maxW:1200});
const gy=1180,s=0.55,head=gy-790*s;
const who=[[170,'an','analyst','uses a mac','happy',1],[460,'tuan','engineer','built the app','neutral',-1],[750,'linh','founder','has no python','neutral',0],
  [1040,'hoa','marketing lead','uses windows','happy',0],[1330,'bao','sales lead','just wants|a page','happy',0]];
who.forEach(([x,n,r,d,mood,look])=>{person(x,gy,{s,mood,look});text(n,x,gy+100,58);text(r,x,gy+160,40,'middle',GREY);d.split('|').forEach((l,i)=>text(l,x,gy+215+i*46,38,'middle',GREY));});
cBubble('my script works. on my laptop.',250,510,{to:[175,head],size:44,maxW:360});
cBubble('that is the problem.',720,540,{to:[475,head],size:44,maxW:320});
rect(230,1480,1040,380,{strokeWidth:3});
highlight(285,1520,720,72);
['a box that runs anywhere','doors, storage and a recipe','fast builds, one file','ready, broken, clean'].forEach((t,i)=>{
  text(String(i+1),310,1575+i*82,48,'start');text(t,380,1575+i*82,48,'start');});
signature();
