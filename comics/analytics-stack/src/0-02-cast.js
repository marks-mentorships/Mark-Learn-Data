// size: 1500x2000
// out: comics/analytics-stack/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who the three main people are, and that the story happens at a small homestay booking app.
cCaption('meet the team at a small homestay booking app in hanoi',190,{size:70,maxW:1200});
const gy=1560,s=0.78,head=gy-790*s;
person(270,gy,{s,pose:'wave',mood:'happy',look:1});
person(750,gy,{s,pose:'rest',mood:'neutral'});
person(1230,gy,{s,pose:'think',mood:'unsure',look:-1});
cBubble('how are we doing?',330,520,{to:[300,head],size:48,maxW:340});
cBubble('don\u2019t slow down my app db.',750,740,{to:[760,head],size:44,maxW:360});
cBubble('i\u2019m new here. i want to answer questions with data.',1220,520,{to:[1200,head],size:44,maxW:380,think:true});
[[270,'linh','founder','asks the questions'],[750,'tuan','engineer','owns the app db'],[1230,'an','analyst','our first data hire']].forEach(([x,n,r,d])=>{
  text(n,x,gy+110,64);text(r,x,gy+175,46,'middle',GREY);text(d,x,gy+235,40,'middle',GREY);});
signature();
