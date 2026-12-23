// size: 1500x2000
// out: comics/data-modeling/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who is in the story, and what the four chapters teach.
cCaption('the same homestay booking app in hanoi. now everyone wants numbers.',150,{size:64,maxW:1200});
const gy=1350,s=0.55,head=gy-790*s;
const castQ=[[170,'an','analyst','builds the\ntables','happy',1],[460,'tuan','engineer','built the\napp','neutral',0],
  [750,'linh','founder','asks\nquestions','happy',0],[1040,'hoa','marketing lead','reports on\nguests','happy',0],[1330,'bao','sales lead','follows the\nmoney','neutral',-1]];
castQ.forEach(([x,n,r,d,mood,look])=>{person(x,gy,{s,mood,look});
  text(n,x,gy+90,60);text(r,x,gy+145,40,'middle',GREY);d.split('\n').forEach((l,i)=>text(l,x,gy+205+i*48,38,'middle',GREY));});
cBubble('i drew a star on the whiteboard once. now i have to build it.',350,560,{to:[175,head-6],size:46,maxW:430});
cBubble('start with a small copy. 400 bookings.',920,640,{to:[475,head-6],size:46,maxW:360});
rect(300,1650,900,290,{strokeWidth:3});
highlight(335,1668,520,62);
['1  one row per what?','2  numbers you can trust','3  when things change','4  one model, many questions']
  .forEach((l,i)=>text(l,350,1715+i*66,48,'start'));
signature();
