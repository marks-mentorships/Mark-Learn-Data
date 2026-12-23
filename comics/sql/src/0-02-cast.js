// size: 1500x2000
// out: comics/sql/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who is in the story, and what the four chapters teach.
cCaption('the same homestay booking app in hanoi. new questions for its data.',150,{size:64,maxW:1200});
const gy=1260,s=0.55,head=gy-790*s;
[[170,'linh','founder','asks questions','happy',1],[460,'tuan','engineer','built the app','neutral',0],[750,'an','analyst','finds answers','unsure',0],[1040,'hoa','marketing lead','asks who','happy',0],[1330,'bao','sales lead','asks how much','neutral',-1]].forEach(([x,n,r,d,m,k])=>{
  person(x,gy,{s,mood:m,look:k});
  text(n,x,gy+90,60);text(r,x,gy+145,40,'middle',GREY);text(d,x,gy+195,38,'middle',GREY);});
cBubble('which city is doing best?',300,540,{to:[180,head-10],size:48,maxW:360});
cBubble('my query runs. i just don\u2019t know if it\u2019s right.',830,560,{to:[755,head-10],size:46,maxW:440});
rect(330,1530,840,340,{strokeWidth:3});
highlight(370,1560,450,66);
lines(['1  ask one table','2  count and join','3  steps, grain and time','4  look across, look inside'],390,1610,50,75,'start');
signature();
