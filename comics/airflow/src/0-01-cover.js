// size: 1500x2000
// out: comics/airflow/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: This is a comic about Airflow: loose scripts on top, one tidy dag that runs them in order at the bottom.
const cvClock=(x,y,r,h)=>{ell(x,y,r*2,r*2,{strokeWidth:2.8});line(x,y,x,y-r*0.75,{strokeWidth:2.4});const a=h*Math.PI/6;line(x,y,x+Math.sin(a)*r*0.55,y-Math.cos(a)*r*0.55,{strokeWidth:2.8});};
// top: three loose scripts at odd angles
[[300,270,-12,'extract.py',2,'2:00'],[1120,230,9,'transform.py',3,'3:00'],[690,500,6,'load.py',4,'4:00']].forEach(([x,y,a,n,h,t])=>{
  const r=a*Math.PI/180,P=(u,v)=>[x+u*Math.cos(r)-v*Math.sin(r),y+u*Math.sin(r)+v*Math.cos(r)];
  const c=[P(-170,-110),P(170,-110),P(170,110),P(-170,110)];c.forEach((p,i)=>line(...p,...c[(i+1)%4],{strokeWidth:3}));
  const l=text(n,x,y-30,46);l.setAttribute('transform',`rotate(${a} ${x} ${y})`);
  [20,55].forEach(v=>line(...P(-120,v),...P(20,v),{strokeWidth:2,stroke:GREY}));
  const [cx,cy]=P(110,45);cvClock(cx,cy,42,h);text(t,...P(70,165),42,'middle',GREY);});
text('?',720,300,150,'middle',GREY);
highlight(695,740,385,112);
text('learn airflow,',W/2,830,112);text('drawn',W/2,950,112);
text('a comic in four chapters',W/2,1070,56,'middle',GREY);
// bottom: the tidy path
const y=1270;
cvClock(105,y+60,55,2);
arrow([[170,y+60],[195,y+58],[220,y+60]],{strokeWidth:2.6});
[['extract',230],['transform',530],['load',830]].forEach(([n,x])=>{rect(x,y,230,120);text(n,x+115,y+75,40);});
arrow([[465,y+60],[495,y+55],[525,y+60]],{stroke:BLUE,strokeWidth:4});
arrow([[765,y+60],[795,y+55],[825,y+60]]);
arrow([[1065,y+60],[1095,y+55],[1130,y+60]]);
rect(1140,y-40,250,210);[[1175,60],[1240,120],[1305,160]].forEach(([x,h])=>rect(x,y+150-h,42,h,{fill:INK,fillStyle:'hachure',hachureGap:12,strokeWidth:2.4}));
person(1080,1840,{s:0.45,pose:'point',look:-1,mood:'happy',to:[950,1480]});
text('an',1080,1910,50);
signature();
