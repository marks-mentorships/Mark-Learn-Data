// Helpers for this comic only. A page loads them with "// kit: comics/index-vs-partition/kit.js".
// One picture carries the comic: the table is a cabinet, a drawer is a piece of the table, a pulled-out drawer was read.

// drawer(x,y,w,h,{open,label,size,hl}): label sits on the front; an open one shows its dark inside. An open front hangs h*0.3 lower.
const drawer=(x,y,w,h,o={})=>{const sw=o.sw||3,sz=o.size||40;let fx=x,fy=y,fw=w;
  if(o.open){fx=x-w*0.035;fw=w*1.07;fy=y+h*0.3;
    add(rc.polygon([[x,y],[x+w,y],[fx+fw,fy],[fx,fy]],O({strokeWidth:sw,fill:INK,fillStyle:'solid',roughness:1})));}
  rect(fx,fy,fw,h,{strokeWidth:sw,fill:'#fff',fillStyle:'solid',roughness:1.2});
  if(o.hl)highlight(fx+12,fy+10,fw-24,h-20);
  const ls=o.label?String(o.label).split('\n'):[];
  ls.forEach((l,i)=>text(l,fx+fw/2,fy+h/2+sz*0.34+(i-(ls.length-1)/2)*sz*1.15-(o.knob===false||ls.length>1?0:h*0.08),sz));
  if(o.knob!==false&&ls.length<2)ell(fx+fw/2,fy+h*(ls.length?0.87:0.5),Math.min(34,w*0.2),Math.min(13,h*0.14),{strokeWidth:2.2});};
// cabinet(x,y,w,h,cols,rows,{open:[numbers],hl:number,labels,size,gap}): numbered left to right, top to bottom
const cabinet=(x,y,w,h,cols,rows,o={})=>{const g=o.gap||16,dw=(w-g*(cols+1))/cols,dh=(h-g*(rows+1))/rows*(o.fill||0.76);
  rect(x,y,w,h,{strokeWidth:o.sw||3});
  for(let i=0;i<cols*rows;i++)drawer(x+g+(i%cols)*(dw+g),y+g+Math.floor(i/cols)*((h-g)/rows),dw,dh,
    {open:(o.open||[]).includes(i+1),label:(o.labels||[])[i],size:o.size,sw:o.sw,knob:o.knob,hl:o.hl===i+1});};
