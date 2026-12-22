// size: 1500x2000
// out: comics/git-github/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who the five people are and what each of the four chapters covers.
cCaption('the same small homestay booking app in hanoi. this time, the story is about an\u2019s files.',150,{size:62,maxW:1200});
const gy=1180,s=0.42,head=gy-790*s;
[[150,'linh','founder',{pose:'rest'}],[450,'tuan','engineer',{pose:'rest',look:1}],[750,'an','analyst',{pose:'think',mood:'unsure'}],
 [1050,'hoa','marketing',{mood:'happy'}],[1350,'bao','sales',{mood:'happy'}]].forEach(([x,n,r,o])=>{
  person(x,gy,Object.assign({s},o));text(n,x,gy+80,48);text(r,x,gy+132,38,'middle',GREY);});
cBubble('i have four files called revenue.',900,520,{to:[765,head],size:46,maxW:440});
cBubble('you need git.',320,670,{to:[440,head],size:46,maxW:360});
highlight(395,1440,480,75);
['1  save points','2  undo and branches','3  together on github','4  clean, rescue, automate'].forEach((l,i)=>text(l,420,1495+i*100,50,'start'));
signature();
