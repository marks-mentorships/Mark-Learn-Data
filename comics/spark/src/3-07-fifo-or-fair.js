// size: 1500x2000
// out: comics/spark/images/3-07-fifo-or-fair.png
// kit: tools/comic-kit.js
// Reader gets: inside one application, FIFO serves jobs in order while FAIR shares the task slots between pools, so a short job need not wait for a long one.
cCaption('hoa wants a quick count while an\u2019s long job is running in the same app',130,{size:60,maxW:1200});
const cw=170,ch=62,x0=200;
const grid=(y,who)=>{for(let c=0;c<7;c++)for(let r=0;r<4;r++){const n=who(c,r);rect(x0+c*cw,y+r*ch,cw,ch,{strokeWidth:2,roughness:1,...(n=='hoa'?{fill:'#fff',fillStyle:'solid'}:{})});text(n,x0+c*cw+cw/2,y+r*ch+45,38);}
  text('slots',x0-20,y+140,38,'end',GREY);};
text('FIFO',x0,295,50,'start');
grid(315,(c,r)=>c==6?'hoa':'an');
text('time',x0+7*cw,615,38,'end',GREY);arrow([[x0,605],[700,605],[1250,605]],{stroke:GREY,strokeWidth:2.4});
text('FAIR, two pools',x0,695,50,'start');
highlight(x0-6,715+2*ch-4,2*cw+12,2*ch+8);
for(let c=0;c<7;c++)for(let r=0;r<4;r++){const n=(c<2&&r>1)?'hoa':'an';rect(x0+c*cw,715+r*ch,cw,ch,{strokeWidth:2,roughness:1});text(n,x0+c*cw+cw/2,760+r*ch,38);}
text('slots',x0-20,855,38,'end',GREY);
lines(['spark.scheduler.mode  FAIR','sc.setLocalProperty("spark.scheduler.pool", "quick")'],x0,1015,40,56);
text('two jobs at once needs two threads',x0,1125,38,'start',GREY);
const gy=1890,s=0.52,head=gy-790*s;
person(260,gy,{s,mood:'unsure',look:1});person(1240,gy,{s,mood:'happy',look:-1});
cLabel('hoa',215,gy-190,{side:'left'});cLabel('an',1285,gy-190);
cBubble('do i have to wait for yours to finish?',370,1270,{to:[265,head-8],size:44,maxW:560});
cBubble('not any more. your count has its own pool.',1100,1270,{to:[1235,head-8],size:44,maxW:560});
signature();
