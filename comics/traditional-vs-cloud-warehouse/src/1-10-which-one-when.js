// size: 1500x2000
// out: comics/traditional-vs-cloud-warehouse/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// Reader gets: take a traditional warehouse when data must stay in the building or steady, full work runs on machines already paid for; rent in the cloud when the work changes, the team is small or you start new.
// chip: a processor, drawn as a small square with pins
const chip=(x,y,w,h,o={})=>{for(let i=1;i<4;i++){line(x+w*i/4,y-14,x+w*i/4,y,{strokeWidth:2.4,...o});line(x+w*i/4,y+h,x+w*i/4,y+h+14,{strokeWidth:2.4,...o});}
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',...o});rect(x+w*0.3,y+h*0.3,w*0.4,h*0.4,{strokeWidth:2,...o});};
cCaption('which one, and when?',130,{size:72});
rect(50,190,680,1130,{strokeWidth:3.4});rect(770,190,680,1130,{strokeWidth:3.4});
text('traditional',390,262,60);text('cloud',1110,262,60);
text('buy the box, or keep it',390,324,44);text('rent the parts',1110,324,44);
rect(150,370,480,270,{strokeWidth:8});
[0,1,2].forEach(i=>{const x=168+i*150;rect(x,388,144,234,{strokeWidth:2.6});chip(x+32,415,80,46);cyl(x+22,490,100,115);});
cyl(850,380,200,250);
[0,1,2].forEach(i=>{const o=i?{stroke:GREY,strokeLineDash:[10,8],roughness:0.8}:{};line(1062,415+i*90,1165,415+i*90,{strokeWidth:2.4,...o});chip(1180,390+i*90,120,50,o);});
const tick=(x,y)=>{line(x,y,x+13,y+17,{strokeWidth:4});line(x+13,y+17,x+38,y-22,{strokeWidth:4});};
[[80,['data must stay','in the building'],['the work is steady','and full, on machines','already paid for']],
 [800,['the work goes','up and down'],['the team is small:','nobody to fix disks'],['you start new, and','nobody knows the size']]].forEach(([x,...its])=>{
  text('take this when',x+310,730,44,'middle',GREY);
  its.forEach((it,i)=>{const y=825+i*(its.length<3?215:170);tick(x+8,y-6);lines(it,x+72,y,50,62);});});
const gy=1895,s=0.55,head=gy-790*s;
person(310,gy,{s,mood:'happy',pose:'wave',look:1});
cBubble('we start new, and nobody knows our size. we rent.',880,1600,{to:[385,head+95],size:52,maxW:560});
cLabel('linh',310+75*s,gy-120*s);
signature();
