// size: 1500x2000
// out: comics/snowflake/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who the five people are, and what the four chapters cover.
cCaption('the homestay app in hanoi needs a real warehouse. an will run it.',180,{size:68,maxW:1200});
const gy=1240,s=0.5,head=gy-790*s;
highlight(700,gy+38,100,66);
[[170,'linh','founder','happy',1],[460,'tuan','engineer','neutral',0],[750,'an','analyst','happy',0],[1040,'hoa','marketing','neutral',0],[1330,'bao','sales','happy',-1]].forEach(([x,n,r,mood,look])=>{
  person(x,gy,{s,mood,look});text(n+',',x,gy+90,54);text(r,x,gy+145,42,'middle',GREY);});
cBubble('what will it cost?',300,600,{to:[180,head-5],size:48,maxW:340});
cBubble('i\u2019ll start small and find out.',850,620,{to:[755,head-5],size:48,maxW:420});
line(250,1470,1250,1470,{strokeWidth:2.4,stroke:GREY});
['a warehouse you rent','data that keeps changing','safe, fast, visible','beyond the table'].forEach((t,i)=>{
  text(String(i+1),380,1570+i*85,54,'start');text(t,450,1570+i*85,54,'start');});
signature();
