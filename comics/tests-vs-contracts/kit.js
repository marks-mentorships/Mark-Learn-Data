// Drawings that several pages of this comic share. Loaded after tools/comic-kit.js.

// kTable(x,y,cols,rows,{size,rh}): cols = [[header,width,'end'?]]. A 'NULL' cell is grey. Returns the bottom y.
const kTable=(x,y,cols,rows,o={})=>{const sz=o.size||42,rh=o.rh||72,w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:3});line(x,y+rh,x+w,y+rh,{strokeWidth:2.4});let cx=x;
  cols.forEach((c,i)=>{const end=c[2]==='end',tx=end?cx+c[1]-22:cx+22,a=end?'end':'start',base=rh/2+sz*0.3;
    text(c[0],tx,y+base,sz,a,GREY);
    rows.forEach((r,j)=>text(String(r[i]),tx,y+rh*(j+1)+base,sz,a,r[i]==='NULL'?GREY:INK));cx+=c[1];});
  return y+h;};
const kTick=(x,y,k=1)=>{line(x-26*k,y,x-8*k,y+20*k,{strokeWidth:5});line(x-8*k,y+20*k,x+28*k,y-26*k,{strokeWidth:5});};
const kCross=(x,y,k=1)=>{line(x-22*k,y-22*k,x+22*k,y+22*k,{strokeWidth:5});line(x+22*k,y-22*k,x-22*k,y+22*k,{strokeWidth:5});};
// the test: a lens. (hx,hy) is the end of the handle.
const kLens=(cx,cy,r,hx,hy)=>{const a=Math.atan2(hy-cy,hx-cx);ell(cx,cy,2*r,2*r,{strokeWidth:6});
  line(cx+Math.cos(a)*r,cy+Math.sin(a)*r,hx,hy,{strokeWidth:12});};
// the contract: a paper with a folded corner; small ones get grey lines and two names under them
const kPaper=(x,y,w,h,mini)=>{const f=w*0.13;
  add(rc.polygon([[x,y],[x+w-f,y],[x+w,y+f],[x+w,y+h],[x,y+h]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3})));
  line(x+w-f,y,x+w-f,y+f,{strokeWidth:2.4});line(x+w-f,y+f,x+w,y+f,{strokeWidth:2.4});
  if(mini){[0.24,0.38,0.52].forEach((k,i)=>line(x+w*0.15,y+h*k,x+w*[0.68,0.85,0.75][i],y+h*k,{strokeWidth:2.4,stroke:GREY}));
    [0.15,0.56].forEach(k=>{const a=x+w*k,b=y+h*0.8,u=w*0.07;curve([[a,b],[a+u,b-u*1.6],[a+2*u,b+u*0.5],[a+3*u,b-u],[a+4*u,b]],{strokeWidth:2.8});});}};
// the brick wall between the app and the warehouse; the doorway (dh high) is at its foot, shut:true fills it with a door, leaf:0 leaves it empty, else a door leaf stands open on the left
const kWall=(x,y,h,dh,o={})=>{const w=o.w||60,b=o.brick||44,bh=h-dh;rect(x,y,w,bh,{strokeWidth:3});
  for(let i=1;i*b<bh-8;i++)line(x,y+i*b,x+w,y+i*b,{strokeWidth:1.6,stroke:GREY,roughness:0.8});
  for(let i=0;i*b<bh-8;i++){const v=x+w*(i%2?0.32:0.68);line(v,y+i*b,v,Math.min(y+(i+1)*b,y+bh),{strokeWidth:1.6,stroke:GREY,roughness:0.8});}
  if(o.shut){rect(x+6,y+bh+4,w-12,dh-4,{strokeWidth:5});ell(x+w*0.68,y+bh+dh*0.55,w*0.16,w*0.16,{fill:INK,fillStyle:'solid'});}
  else{line(x-14,y+h,x+w+14,y+h,{strokeWidth:3});const t=y+bh,l=o.leaf??76;
    if(l){line(x,t,x-l,t+l*0.45,{strokeWidth:3});line(x-l,t+l*0.45,x-l,y+h+l*0.45,{strokeWidth:3});line(x-l,y+h+l*0.45,x,y+h,{strokeWidth:3});}
    line(x,t,x,y+h,l?{strokeWidth:3}:{strokeWidth:1.8,stroke:GREY});line(x+w,t,x+w,y+h,{strokeWidth:1.8,stroke:GREY});
    if(l)ell(x-l*0.78,t+dh*0.55,10,16,{strokeWidth:2.4});}};
// a person who faces and points left: the figure is mirrored, `to` stays in page coordinates
const kLeft=(cx,gy,o={})=>{const n=svg.childNodes.length;person(cx,gy,{...o,to:o.to&&[2*cx-o.to[0],o.to[1]]});
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');[...svg.childNodes].slice(n).forEach(e=>g.appendChild(e));
  g.setAttribute('transform','translate('+2*cx+' 0) scale(-1 1)');svg.appendChild(g);};
