// Shared drawings of "Replication vs sharding": the notebook (one machine), the slips (questions and changes),
// the photocopier (replication) and the scissors (sharding).
// A page loads it after tools/comic-kit.js with a second "// kit:" line.

// rvBook(x, y, w, h, {title, size, depth, ring, stroke}): a ring notebook, rings on the left edge, more pages behind it.
// The title stands above a line. Returns the y of that line.
const rvBook=(x,y,w,h,o={})=>{const d=o.depth??12,c=o.stroke||INK,sw=o.sw||3,sz=o.size||44,step=o.ring||62;
  if(d)[d,d/2].forEach(k=>add(rc.linearPath([[x+w,y+k],[x+w+k,y+k],[x+w+k,y+h+k],[x+k,y+h+k],[x+k,y+h]],O({stroke:c,strokeWidth:sw*0.65,roughness:0.6}))));
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:sw,roughness:1,stroke:c});
  const n=Math.max(3,Math.round(h/step));
  for(let i=0;i<n;i++)ell(x,y+(i+0.5)*h/n,32,13,{strokeWidth:2.2,roughness:0.6,stroke:c,fill:'#fff',fillStyle:'solid'});
  if(!o.title)return y;
  text(o.title,x+w/2+8,y+sz*1.08,sz,'middle',c);line(x+26,y+sz*1.62,x+w-14,y+sz*1.62,{strokeWidth:2,roughness:0.8,stroke:c});return y+sz*1.62;};

// rvSlip(x, y, s, black): one slip of paper. White is a question, black is a change.
const rvSlip=(x,y,s,black)=>add(rc.rectangle(x,y,s,s,O({strokeWidth:2,roughness:0.7,bowing:0.5,fill:black?INK:'#fff',fillStyle:'solid'})));
// rvTower(x, base, black, white, {cols, s, gap}): slips piled up from the base, black ones first. Returns the y of its top.
const rvTower=(x,base,black,white,o={})=>{const cols=o.cols||5,s=o.s||32,g=o.gap||6,n=black+white;
  for(let i=0;i<n;i++)rvSlip(x+(i%cols)*(s+g),base-(Math.floor(i/cols)+1)*(s+g),s,i<black);
  return base-Math.ceil(n/cols)*(s+g);};

// rvMarks(x, y, n, {cols, w, h, gx, gy, black}): one small box per booking. black(i) says which ones are filled.
const rvMarks=(x,y,n,o={})=>{const cols=o.cols||10,w=o.w||18,h=o.h||13,gx=o.gx||7,gy=o.gy||10;
  for(let i=0;i<n;i++)add(rc.rectangle(x+(i%cols)*(w+gx),y+Math.floor(i/cols)*(h+gy),w,h,O({strokeWidth:1.5,roughness:0.5,bowing:0.3,...(o.black&&o.black(i)?{fill:INK,fillStyle:'solid'}:{})})));};

// rvCopier(x, y, w): a photocopier with an open lid, about 0.8*w high, x,y is the top left of its glass.
const rvCopier=(x,y,w)=>{const h=w*0.62,sw={strokeWidth:3.4,roughness:1};
  add(rc.polygon([[x+w*0.06,y],[x-w*0.04,y-w*0.3],[x+w*0.86,y-w*0.3],[x+w*0.94,y]],O({...sw,fill:'#fff',fillStyle:'solid'})));
  rect(x-w*0.03,y,w*1.06,w*0.09,{...sw,fill:'#fff',fillStyle:'solid'});
  rect(x,y+w*0.09,w,h-w*0.09,{...sw,fill:'#fff',fillStyle:'solid'});
  ell(x+w*0.87,y+w*0.18,w*0.08,w*0.08,{strokeWidth:2.6});line(x+w*0.62,y+w*0.18,x+w*0.77,y+w*0.18,{strokeWidth:2.6});
  rect(x+w*0.12,y+w*0.32,w*0.76,w*0.06,{strokeWidth:2.6,fill:INK,fillStyle:'solid'});};

// rvScissors(x, y, s, angle): the blades point up at angle 0, x,y is the screw.
const rvScissors=(x,y,s=1,angle=0)=>{const a=angle*Math.PI/180,P=(u,v)=>[x+(u*Math.cos(a)-v*Math.sin(a))*s,y+(u*Math.sin(a)+v*Math.cos(a))*s],sw={strokeWidth:3.6*Math.max(1,s*0.8),roughness:0.8};
  line(...P(-16,46),...P(22,-110),sw);line(...P(16,46),...P(-22,-110),sw);
  ell(...P(-26,74),46*s,58*s,sw);ell(...P(26,74),46*s,58*s,sw);ell(x,y,9*s,9*s,{fill:INK,fillStyle:'solid'});};

const rvCross=(x,y,k=1,o={})=>{line(x-24*k,y-24*k,x+24*k,y+24*k,{strokeWidth:5,...o});line(x+24*k,y-24*k,x-24*k,y+24*k,{strokeWidth:5,...o});};
