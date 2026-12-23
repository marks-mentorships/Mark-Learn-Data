// size: 1500x2000
// out: comics/cicd/images/1-03-ci-and-cd.png
// kit: tools/comic-kit.js
// Reader gets: CI checks every change before it joins main, and CD gets a checked change safely to the people who use it.
cCaption('two short names, two questions.',150,{size:66});
const g0=svg.childNodes.length;
text('CI, continuous integration:',410,450,42);
highlight(185,482,450,66);
text('is this change good?',410,530,46);
['CD, continuous delivery','or deployment:','how does it reach','users safely?'].forEach((l,i)=>text(l,1100,360+i*62,i<2?42:46));
const br=(a,b)=>{line(a,640,b,640,{strokeWidth:3});line(a,640,a,685);line(b,640,b,685);line((a+b)/2,640,(a+b)/2,600);};
br(60,750);br(790,1440);
const y=830;
rect(60,y-55,280,110,{strokeWidth:3});text('an\u2019s change',200,y+16,44);
arrow([[345,y],[400,y],[455,y]]);
line(470,y-100,470,y+60,{strokeWidth:4});line(580,y-100,580,y+60,{strokeWidth:4});[-60,-20,20].forEach(d=>line(470,y+d,580,y+d,{strokeWidth:3}));
arrow([[590,y],[640,y],[680,y]]);
rect(690,y-55,170,110,{strokeWidth:3});text('main',775,y+16,48);
arrow([[865,y],[900,y],[930,y]]);
rect(940,y-65,140,100,{strokeWidth:3});rect(1080,y-35,80,70,{strokeWidth:3});[975,1120].forEach(x=>ell(x,y+55,46,46,{fill:'#fff',fillStyle:'solid',strokeWidth:3}));
arrow([[1170,y],[1205,y],[1240,y]]);
text('readers',1345,y+16,48);
['every change','the same checks','a clean machine'].forEach((l,i)=>text(l,410,990+i*60,42,'middle',GREY));
[...svg.childNodes].slice(g0).forEach(e=>e.setAttribute('transform','translate(0,-80)'));
const gy=1880,s=0.55,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});
person(1330,gy,{s,pose:'think',mood:'neutral',look:-1});
cBubble('your rename was fine. nobody asked the other model.',470,1210,{to:[185,head],size:44,maxW:520});
cBubble('so let a machine ask. every time.',1060,1240,{to:[1320,head],size:44,maxW:400});
cLabel('tuan',170+70*s,gy-250*s);
cLabel('an',1330-70*s,gy-250*s,{side:'left'});
signature();
