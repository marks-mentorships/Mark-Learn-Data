// size: 1500x2000
// out: comics/python/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who is in the story, and what the four chapters teach.
cCaption('the same homestay booking app in hanoi. the same question, every single morning.',180,{size:60,maxW:1350});
const gy=1180,s=0.55,head=gy-790*s;
const X=[170,460,750,1040,1330];
person(X[0],gy,{s,mood:'unsure',look:1});
person(X[1],gy,{s,mood:'neutral'});
person(X[2],gy,{s,pose:'wave',mood:'happy'});
person(X[3],gy,{s,mood:'happy'});
person(X[4],gy,{s,mood:'neutral',look:-1});
[['an','analyst','knows SQL'],['tuan','engineer','built the app'],['linh','founder','asks questions'],['hoa','marketing lead','reads reviews'],['bao','sales lead','knows statuses']].forEach(([n,r,d],i)=>{
  text(n,X[i],gy+100,60);text(r,X[i],gy+160,38,'middle',GREY);text(d,X[i],gy+215,38,'middle',GREY);});
cBubble('i can ask a table anything. first i have to clean it.',310,520,{to:[175,head],size:44,maxW:400});
cBubble('so, which city earns the most today?',850,540,{to:[755,head],size:44,maxW:380});
rect(330,1460,840,400,{strokeWidth:3});
highlight(390,1502,340,64);
['1  first lines','2  functions and files','3  whole tables','4  it runs without an'].forEach((t,i)=>text(t,400,1550+i*88,52,'start'));
signature();
