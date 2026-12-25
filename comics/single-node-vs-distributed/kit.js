// The desk: one machine is one desk. The desk top is its memory, the drawers are its disk, and each worker is a core.
// A page loads it with "// kit: comics/single-node-vs-distributed/kit.js", after tools/comic-kit.js.

// snvDesk(x, y, w, h, {drawers, open}): desk top at y, floor at y+h, drawers on the left.
// open: index of a drawer that stands open, or 'all', with papers in it and no knob, so that its front has room for a label. Returns the drawer block {x,y,w,h,dh}.
const snvDesk=(x,y,w,h,o={})=>{const n=o.drawers||2,isOpen=i=>o.open==='all'||i===o.open,t=Math.max(14,h*0.08),px=x+w*0.05,pw=o.pw||w*0.36,dh=(h-t)/n;
  rect(px,y+t,pw,h-t,{fill:'#fff',fillStyle:'solid',strokeWidth:3});
  line(x+w*0.93,y+t,x+w*0.93,y+h,{strokeWidth:5});
  for(let i=0;i<n;i++){const dy=y+t+i*dh;if(i&&!isOpen(i))line(px,dy,px+pw,dy,{strokeWidth:2.4});
    if(isOpen(i)){for(let k=0;k<5;k++)rect(px+14+k*(pw-70)/4,dy+8-(k%2)*4,44,dh*0.6,{fill:'#fff',fillStyle:'solid',strokeWidth:1.8});
      rect(px-12,dy+dh*0.36,pw+24,dh*0.62,{fill:'#fff',fillStyle:'solid',strokeWidth:3.2});}
    if(!isOpen(i))ell(px+pw/2,dy+dh*0.78,Math.min(34,pw*0.2),10,{strokeWidth:2.4});}
  rect(x,y,w,t,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});
  return {x:px,y:y+t,w:pw,h:h-t,dh};};

// snvCore(cx, y, s, mood): one core, a small chip with a face that works at the desk top y. Draw it before the desk.
// mood: 'happy' | 'neutral' | 'unsure' | 'sleep'
const snvCore=(cx,y,s=1,mood='happy')=>{const X=a=>cx+a*s,Y=b=>y-b*s,K=2.8*Math.max(0.75,s);
  rect(X(-26),Y(62),52*s,62*s,{fill:'#fff',fillStyle:'solid',strokeWidth:K});
  curve([[X(-26),Y(50)],[X(-58),Y(30)],[X(-62),Y(4)]],{strokeWidth:K});curve([[X(26),Y(50)],[X(58),Y(30)],[X(62),Y(4)]],{strokeWidth:K});
  [-24,0,24].forEach(d=>{line(X(d),Y(166),X(d),Y(184),{strokeWidth:K,roughness:0.8});
    line(X(-50),Y(114+d),X(-66),Y(114+d),{strokeWidth:K,roughness:0.8});line(X(50),Y(114+d),X(66),Y(114+d),{strokeWidth:K,roughness:0.8});});
  rect(X(-50),Y(166),100*s,104*s,{fill:'#fff',fillStyle:'solid',strokeWidth:K});
  [-20,20].forEach(d=>mood==='sleep'?line(X(d-9),Y(118),X(d+9),Y(118),{strokeWidth:K,roughness:0.6}):ell(X(d),Y(122),9*s,14*s,{fill:INK,fillStyle:'solid',strokeWidth:1}));
  if(mood==='happy')curve([[X(-18),Y(90)],[X(0),Y(80)],[X(18),Y(90)]],{strokeWidth:K});
  else if(mood==='unsure')curve([[X(-18),Y(82)],[X(0),Y(92)],[X(18),Y(84)]],{strokeWidth:K});
  else line(X(-14),Y(86),X(14),Y(86),{strokeWidth:K,roughness:0.8});};

// snvPaper(cx, cy, w, h, deg, label, size, color): a sheet of paper, turned by deg, with one or more lines on it.
const snvPaper=(cx,cy,w,h,deg=0,label='',size=38,color=INK)=>{const g=document.createElementNS('http://www.w3.org/2000/svg','g');
  g.setAttribute('transform',`rotate(${deg} ${cx} ${cy})`);
  g.appendChild(rect(cx-w/2,cy-h/2,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.6}));
  const ls=label===''?[]:String(label).split('\n');ls.forEach((l,i)=>g.appendChild(text(l,cx,cy+size*0.34+(i-(ls.length-1)/2)*size*1.15,size,'middle',color)));
  return add(g);};

// snvTick / snvCross: hand-drawn marks centred on x,y
const snvTick=(x,y,k=1)=>{line(x-24*k,y,x-6*k,y+20*k,{strokeWidth:5});line(x-6*k,y+20*k,x+28*k,y-24*k,{strokeWidth:5});};
const snvCross=(x,y,k=1)=>{line(x-22*k,y-22*k,x+22*k,y+22*k,{strokeWidth:5});line(x+22*k,y-22*k,x-22*k,y+22*k,{strokeWidth:5});};
