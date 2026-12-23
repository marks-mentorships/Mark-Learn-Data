// size: 1500x2000
// out: comics/ingestion/images/0-02-cast.png
// kit: tools/comic-kit.js
// Reader gets: who is in the story, and what the four chapters teach.
cCaption('the same homestay booking app in hanoi. this time: how the data gets in.',150,{size:60,maxW:1320});
const gy=1250,s=0.55,head=gy-790*s;
const P=[[170,'an','analyst','gets a new job'],[460,'tuan','engineer','owns the API'],[750,'linh','founder','asks questions'],[1040,'hoa','marketing lead','types the sheet'],[1330,'bao','sales lead','loves big sums']];
P.forEach(([x,n,r,d],i)=>{person(x,gy,{s,mood:i===1?'neutral':'happy',pose:i===4?'wave':'rest'});
  text(n,x,gy+80,56);text(r,x,gy+135,38,'middle',GREY);text(d,x,gy+185,38,'middle',GREY);});
cBubble('my copy script is old. you take it.',780,410,{to:[475,head-5],size:46,maxW:420});
cBubble('i only ever used the tables.',250,580,{to:[170,head],size:44,maxW:300});
highlight(285,1540,620,70);
rect(250,1500,1000,360);
['1  get the first copy','2  fail, wait, remember','3  nothing lost, nothing doubled','4  it runs without you'].forEach((l,i)=>text(l,300,1590+i*75,48,'start'));
signature();
