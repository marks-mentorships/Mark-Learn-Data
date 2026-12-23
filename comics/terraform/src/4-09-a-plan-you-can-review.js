// size: 1500x2000
// out: comics/terraform/images/4-09-a-plan-you-can-review.png
// kit: tools/comic-kit.js
// Reader gets: a saved plan is a file, so the plan a colleague approved is exactly the plan that gets applied.
const mk=(t,sub,ring)=>document.fonts.load('40px hand').then(()=>{const i=t.textContent.indexOf(sub),a=t.getExtentOfChar(i),b=t.getExtentOfChar(i+sub.length-1),
  s=+t.getAttribute('font-size'),y=+t.getAttribute('y'),w=b.x+b.width-a.x;
  if(ring)ell(a.x+w/2,y-s*0.3,w+44,s*1.4,{stroke:BLUE,strokeWidth:3.6});else svg.insertBefore(highlight(a.x-8,y-s*0.95,w+16,s*1.3),svg.firstChild);});
const code=(arr,x,y,s,lh,eq)=>arr.map((l,i)=>{const yy=y+i*lh;if(!Array.isArray(l))return text(l,x,yy,s,'start');
  const n=text(l[0],x,yy,s,'start');text('=',x+eq,yy,s,'start');const v=text(l[1],x+eq+s*0.9,yy,s,'start');return [n,v];});
cCaption('in a team, somebody reads the plan before it happens.',110,{size:60,maxW:1100});
// conveyor belt
line(60,520,1440,520,{strokeWidth:4});line(60,580,1440,580,{strokeWidth:4});
for(let x=100;x<1440;x+=120)ell(x,550,44,44,{strokeWidth:2.6});
[['pull request',190],['checks',480],['plan',730],['review',990],['apply',1300]].forEach(([s,x])=>{rect(x-(s.length>6?135:90),300,s.length>6?270:180,90);text(s,x,362,44);line(x,390,x,520,{strokeWidth:2,stroke:GREY});});
rect(720,430,310,86,{fill:'#fff',fillStyle:'solid'});text('release.tfplan',875,486,38);
arrow([[1045,470],[1120,455],[1210,480]]);
lines(['terraform fmt -check','terraform validate','terraform test'],330,650,38,50,'start',GREY);
let y=frame(70,775,1360,552,'terminal','lake');
const t=code(['$ terraform plan -out=release.tfplan','...','Plan: 1 to add, 0 to change, 0 to destroy.'],110,y+48,40,44);
code(['$ terraform show release.tfplan','...'],110,y+196,40,44);
code(['$ terraform apply release.tfplan','Apply complete! Resources: 1 added, 0 changed, 0 destroyed.'],110,y+300,40,46);
code(['$ terraform apply release.tfplan','Error: Saved plan is stale'],110,y+408,40,46);
mk(t[0],'-out=release.tfplan');
text('no question this time: the file is the answer',750,1368,40,'middle',GREY);
text('a plan file can hold secrets. never in git.',750,1418,40,'middle',GREY);
const gy=1840,s=0.46,head=gy-790*s;
person(120,gy,{s,mood:'happy',look:1});
person(1380,gy,{s,mood:'happy',look:-1});
// tuan's stamp
ell(240,1720,50,50,{strokeWidth:3});rect(225,1740,30,45);rect(195,1785,90,40,{fill:INK,fillStyle:'solid'});
cBubble('one to add, none to destroy. approved.',510,1606,{to:[175,head+20],size:42,maxW:380});
cBubble('using it twice does not work. it is stale.',1010,1610,{to:[1325,head+20],size:42,maxW:400});
text('tuan',120,1900,40);text('an',1380,1890,40);
signature();
