// size: 1500x2000
// out: comics/terraform/images/4-08-keep-the-change.png
// kit: tools/comic-kit.js
// Reader gets: when a change made by hand was right, you write it into the code, because only the code keeps it.
const mk=(t,sub,ring)=>document.fonts.load('40px hand').then(()=>{const i=t.textContent.indexOf(sub),a=t.getExtentOfChar(i),b=t.getExtentOfChar(i+sub.length-1),
  s=+t.getAttribute('font-size'),y=+t.getAttribute('y'),w=b.x+b.width-a.x;
  if(ring)ell(a.x+w/2,y-s*0.3,w+44,s*1.4,{stroke:BLUE,strokeWidth:3.6});else svg.insertBefore(highlight(a.x-8,y-s*0.95,w+16,s*1.3),svg.firstChild);});
const code=(arr,x,y,s,lh,eq)=>arr.map((l,i)=>{const yy=y+i*lh;if(!Array.isArray(l))return text(l,x,yy,s,'start');
  const n=text(l[0],x,yy,s,'start');text('=',x+eq,yy,s,'start');const v=text(l[1],x+eq+s*0.9,yy,s,'start');return [n,v];});
cCaption('next week, another change by hand. this one is right.',110,{size:60,maxW:1200});
rect(450,240,600,90);text('drift: who is right?',750,300,46);line(750,330,750,390,{strokeWidth:5});
arrow([[750,390],[600,415],[450,450]]);arrow([[750,390],[900,420],[1050,450]],{stroke:BLUE,strokeWidth:4});
text('the code',310,510,52);text('apply. the real thing',310,575,40);text('goes back.',310,625,40);
text('the change',1070,510,52);text('edit the code.',1070,575,40);
let y=frame(600,640,830,390,'editor','main.tf');
const c=code(['  tags = {',['    team','"data"'],['    owner','"An"'],['    cost_center','"FIN-42"'],'  }'],640,y+52,40,56,330);
document.fonts.load('40px hand').then(()=>{const a=c[3][0].getBBox(),b=c[3][1].getBBox();svg.insertBefore(highlight(a.x+60,a.y+4,b.x+b.width-a.x-52,52),svg.firstChild);});
y=frame(250,1050,1210,400,'terminal','lake');
code(['before the edit:'],280,y+44,38,44);
code(['          - "cost_center" = "FIN-42" -> null'],280,y+95,40,45);
line(270,y+135,1440,y+135,{stroke:GREY,strokeWidth:1.5});
code(['after the edit:','$ terraform plan','No changes. Your infrastructure matches the configuration.'],280,y+185,38,48);
// the little house both roads reach
arrow([[110,660],[95,980],[108,1280]]);arrow([[245,1390],[215,1388],[180,1385]]);
line(30,1370,100,1300,{strokeWidth:3});line(100,1300,170,1370,{strokeWidth:3});rect(45,1370,110,80);
text('No changes.',130,1505,40);
cCaption('terraform apply -refresh-only updates the state. it does not edit your code.',1500,{size:38,maxW:900,x:850,color:GREY});
const gy=1880,s=0.4,head=gy-790*s;
person(100,gy,{s,mood:'happy',look:1});
person(1390,gy,{s,mood:'happy',look:-1});
cBubble('our accountant added that tag, for the bill.',470,1710,{to:[150,head+20],size:40,maxW:380});
cBubble('then it belongs in the code. terraform cannot guess that.',1005,1715,{to:[1340,head+30],size:40,maxW:420});
text('linh',100,1945,40);cLabel('an',1365,1830,{side:'left',size:40});
signature();
