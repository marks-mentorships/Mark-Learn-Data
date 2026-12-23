// size: 1500x2000
// out: comics/capstone/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who is in the story, and what the four chapters build.
cCaption('the same homestay booking company in hanoi. this time an builds the whole thing.',150,{size:60,maxW:1350});
const gy=1120,s=0.5,head=gy-790*s;
const cast=[[750,'an','analyst','\u201cbuilds it\u201d','happy'],[460,'tuan','engineer','\u201cbuilt the app\u201d','neutral'],[170,'linh','founder','\u201cwants proof\u201d','neutral'],[1040,'hoa','marketing lead','\u201csays 1.20M\u201d','happy'],[1330,'bao','sales lead','\u201csays 1.35M\u201d','happy']];
cast.forEach(([x,n,r,d,m])=>{person(x,gy,{s,mood:m});text(n,x,gy+90,56);text(r,x,gy+145,38,'middle',GREY);text(d.slice(1,-1),x,gy+200,38,'middle',GREY);});
cBubble('give me one laptop. i will show you.',880,470,{to:[755,head],size:44,maxW:380});
cBubble('where does our revenue number come from?',300,440,{to:[175,head],size:46,maxW:440});
rect(230,1430,1040,420);
highlight(300,1661,720,70);
['get the data in','tables you can trust','one number, every day','show it and ship it'].forEach((t,i)=>{const y=1515+i*100;text(String(i+1),320,y,52,'start');text(t,400,y,52,'start');});
signature();
