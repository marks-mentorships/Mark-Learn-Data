// size: 1500x2000
// out: comics/cicd/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who is in the story, and what the four chapters teach.
cCaption('the same homestay booking app in hanoi.\none repo, and nothing checks it.',150,{size:62,maxW:1400});
const gy=1180,s=0.55,head=gy-790*s;
const xs=[170,460,750,1040,1330];
xs.forEach((x,i)=>person(x,gy,{s,mood:['neutral','neutral','neutral','happy','happy'][i],look:i<2?1:0}));
[['an','analyst','changes','tables'],['tuan','engineer','reviews','changes'],['linh','founder','reads the','numbers'],['hoa','marketing lead','counts','paid only'],['bao','sales lead','counts','pending too']].forEach(([n,r,a,b],i)=>{
  text(n,xs[i],gy+90,60);text(r,xs[i],gy+145,38,'middle',GREY);text(a,xs[i],gy+205,38,'middle',GREY);text(b,xs[i],gy+250,38,'middle',GREY);});
cBubble('i change a file, and hope.',300,420,{to:[180,head],size:46,maxW:380});
cBubble('hope is not a check.',770,550,{to:[490,head+10],size:46,maxW:360});
highlight(240,1565,800,66);
rect(180,1520,1140,350,{strokeWidth:3});
['1  catch it on your laptop','2  let a clean machine check it','3  check the data too','4  ship it safely'].forEach((t,i)=>text(t,260,1612+i*74,50,'start'));
signature();
