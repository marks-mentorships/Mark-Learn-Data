// size: 1500x2000
// out: comics/ai-agents/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who the five people are, that the story continues at the homestay booking app, and what the four chapters cover.
cCaption('the same small homestay booking app in hanoi. the dashboards work. the questions keep coming.',150,{size:62,maxW:1250});
const gy=1230,s=0.5,head=gy-790*s;
[['linh','founder','wave','happy'],['tuan','engineer','rest','neutral'],['an','analyst','think','unsure'],['hoa','marketing','wave','neutral'],['bao','sales','rest','happy']]
  .forEach(([n,r,pose,mood],i)=>{const x=150+i*300;person(x,gy,{s,pose,mood});text(n,x,gy+80,52);text(r,x,gy+135,40,'middle',GREY);});
cBubble('can one of those ai agents help?',330,565,{to:[160,head],size:46,maxW:380});
cBubble('maybe. let me find out how they work.',900,565,{to:[760,head],size:46,maxW:420,think:true});
rect(330,1460,840,390);
highlight(375,1600,560,70);
['1  working with agents','2  build one yourself','3  guardrails','4  is it any good?'].forEach((t,i)=>text(t,390,1545+i*90,52,'start'));
signature();
