// Shared drawings of the timestamps comic. A blue pin is a moment, a clock on a nail is what a wall said.
// tsPin(x, y, k): a map pin with its tip on x,y. ghost:true draws a dashed one, a moment that is only possible.
const tsPin=(x,y,k=1,ghost=false)=>{const o=ghost?{strokeWidth:3,stroke:GREY,strokeLineDash:[10,9],roughness:0.8}:{strokeWidth:3.4,stroke:BLUE,fill:BLUE,fillStyle:'solid',roughness:1};
  line(x,y,x,y-90*k,{strokeWidth:ghost?3:5,stroke:ghost?GREY:BLUE,roughness:0.7,...(ghost?{strokeLineDash:[10,9]}:{})});ell(x,y-120*k,70*k,70*k,o);
  if(!ghost)ell(x-10*k,y-130*k,14*k,12*k,{stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0.5});};
// tsClock(cx, cy, r, h, m): a clock face with 12 ticks and two hands
const tsClock=(cx,cy,r,h,m)=>{ell(cx,cy,2*r,2*r,{strokeWidth:4,roughness:1,fill:'#fff',fillStyle:'solid'});
  const p=(a,k)=>[cx+Math.sin(a)*r*k,cy-Math.cos(a)*r*k];
  for(let i=0;i<12;i++){const a=i*Math.PI/6;line(...p(a,i%3?0.86:0.78),...p(a,0.93),{strokeWidth:i%3?2:4,roughness:0.5});}
  line(cx,cy,...p((h%12+m/60)*Math.PI/6,0.48),{strokeWidth:Math.max(6,r*0.06),roughness:0.8});line(cx,cy,...p(m*Math.PI/30,0.72),{strokeWidth:Math.max(4,r*0.035),roughness:0.8});
  ell(cx,cy,r*0.1,r*0.1,{fill:INK,fillStyle:'solid',strokeWidth:2});};
// tsNail(cx, cy, r): the nail and the string above a clock
const tsNail=(cx,cy,r)=>{line(cx,cy-r*1.45,cx-r*0.5,cy-r*0.88,{strokeWidth:2.6,roughness:0.8});line(cx,cy-r*1.45,cx+r*0.5,cy-r*0.88,{strokeWidth:2.6,roughness:0.8});
  ell(cx,cy-r*1.47,18,18,{fill:INK,fillStyle:'solid',strokeWidth:2});};
const tsSun=(x,y,r)=>{ell(x,y,2*r,2*r,{strokeWidth:3,roughness:1});for(let i=0;i<8;i++){const a=i*Math.PI/4;line(x+Math.cos(a)*r*1.35,y+Math.sin(a)*r*1.35,x+Math.cos(a)*r*1.8,y+Math.sin(a)*r*1.8,{strokeWidth:3,roughness:0.6});}};
const tsMoon=(x,y,r)=>{const d=`M ${x+r*0.35} ${y-r} A ${r} ${r} 0 1 0 ${x+r*0.35} ${y+r} A ${r*0.85} ${r*1.05} 0 0 1 ${x+r*0.35} ${y-r} Z`;add(rc.path(d,O({strokeWidth:3,roughness:0.7})));};
const tsTick=(x,y)=>curve([[x-24,y],[x-6,y+22],[x+32,y-32]],{strokeWidth:6});
const tsCross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5});line(x+22,y-22,x-22,y+22,{strokeWidth:5});};
