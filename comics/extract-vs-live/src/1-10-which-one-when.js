// size: 1500x2000
// out: comics/extract-vs-live/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// Reader gets: a daily decision: extract. A screen people act on within minutes: live. Too big to copy, and totals are enough: live on a summary table.
// clock face at x,y with radius r that shows h:m
const clockAt=(x,y,r,h,m=0)=>{ell(x,y,2*r,2*r,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});
  const hand=(t,l,w)=>line(x,y,x+Math.sin(t)*l,y-Math.cos(t)*l,{strokeWidth:w,roughness:0.7});
  hand((h%12+m/60)/12*2*Math.PI,r*0.5,4);hand(m/60*2*Math.PI,r*0.78,3);};
cCaption('how old may the number be?\nstart with that question.',130,{size:62});
const card=(y,name,why)=>{rect(60,y,1380,350,{strokeWidth:3.2});text(name,560,y+85,62,'start');text('take this when',560,y+145,42,'start',GREY);
  why.forEach((l,i)=>text(l,560,y+210+i*62,47,'start'));
  // the small screen
  rect(190,y+22,220,82,{strokeWidth:3});[24,42,30,54].forEach((h,i)=>rect(238+i*34,y+92-h,20,h,{strokeWidth:2}));};
highlight(542,322,255,78);
card(300,'extract',['a number from this morning is','good enough for the decision.']);text('start here',1400,382,46,'end');
arrow([[300,410],[299,425],[300,446]],{strokeWidth:4});rect(200,450,200,78,{strokeWidth:3});clockAt(300,489,30,6);
cyl(200,555,200,85,{strokeWidth:3});
card(684,'live',['somebody acts on the number','within minutes.']);
arrow([[300,794],[299,864],[300,959]],{strokeWidth:4});clockAt(300,864,34,9);cyl(200,934,200,90,{strokeWidth:3});
card(1068,'live on a summary table',['the table is too big to copy,','and totals are enough.']);
arrow([[300,1178],[299,1218],[300,1278]],{strokeWidth:4});cyl(150,1218,300,185,{strokeWidth:3});clockAt(407,1326,26,6);
rect(235,1286,130,78,{strokeWidth:3,fill:'#fff',fillStyle:'solid'});line(235,1310,365,1310,{strokeWidth:2});line(235,1337,365,1337,{strokeWidth:1.6,stroke:GREY});line(300,1286,300,1364,{strokeWidth:1.6,stroke:GREY});
const gy=1890,s=0.53,head=gy-790*s;
person(230,gy,{s,look:1,mood:'happy'});cLabel('an',280,gy-95);
cBubble('and ask when the warehouse gets new rows. live cannot be newer.',850,1640,{to:[280,head+55],size:48,maxW:640});
signature();
