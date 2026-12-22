// size: 1500x2000
// out: comics/spark/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who the five people are, and what the four chapters cover.
cCaption('the same homestay booking app in hanoi, one question later',160,{size:64,maxW:1200});
const gy=940,s=0.45,head=gy-790*s;
highlight(112,gy+42,96,62);
[[160,'an','analyst','happy','wave'],[455,'tuan','engineer'],[750,'linh','founder'],[1045,'hoa','marketing lead'],[1340,'bao','sales lead']].forEach(([x,n,r,m,p])=>{
  person(x,gy,{s,mood:m||'neutral',pose:p||'rest'});text(n,x,gy+90,56);text(r,x,gy+145,38,'middle',GREY);});
cBubble('i have to learn spark. come with me.',470,420,{to:[175,head-5],size:46,maxW:620});
rect(230,1200,1040,600);
['1  one big job, many small pieces','2  when rows have to move','3  a real cluster','4  make it fast'].forEach((t,i)=>text(t,310,1320+i*125,54,'start'));
signature();
