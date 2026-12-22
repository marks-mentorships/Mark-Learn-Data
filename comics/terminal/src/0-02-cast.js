// size: 1500x2000
// out: comics/terminal/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who is in the story, and what the four chapters teach.
cCaption('the same homestay booking app in hanoi. a new thing to learn.',180,{size:68,maxW:1250});
const gy=1180,s=0.55,head=gy-790*s;
const X=[170,460,750,1040,1330];
person(X[0],gy,{s,pose:'wave',mood:'happy',look:1});
person(X[1],gy,{s,mood:'neutral'});
person(X[2],gy,{s,mood:'neutral'});
person(X[3],gy,{s,pose:'wave',mood:'happy'});
person(X[4],gy,{s,mood:'happy',look:-1});
[['an','analyst','uses a mac'],['tuan','engineer','built the app'],['linh','founder','asks questions'],['hoa','marketing lead','uses windows'],['bao','sales lead','wants it daily']].forEach(([n,r,d],i)=>{
  text(n,X[i],gy+100,60);text(r,X[i],gy+160,38,'middle',GREY);text(d,X[i],gy+215,38,'middle',GREY);});
cBubble('i can draw our whole stack. now i have to run it.',300,520,{to:[175,head],size:44,maxW:400});
cBubble('then you need a terminal.',810,560,{to:[475,head],size:44,maxW:300});
rect(330,1460,840,400,{strokeWidth:3});
highlight(390,1502,640,64);
['1  find your way around','2  files and answers','3  make the shell yours','4  tools and keys'].forEach((t,i)=>text(t,400,1550+i*88,52,'start'));
signature();
