// Shared drawings of "Batch vs streaming": the bucket (batch), the cup (micro-batch) and the tap (stream).
// A page loads it after tools/comic-kit.js with a second "// kit:" line.

// bvBucket(cx, y, w, h, {handle, water, solid}): rim centred on cx,y, sloped walls, a handle above the rim.
// water: two small waves in the rim. solid: the bucket hides what is behind it.
const bvBucket=(cx,y,w,h,o={})=>{const e=w*0.18,b=w*0.74,hh=o.handle??w*0.42,sw={strokeWidth:o.sw||3.4,roughness:1.2};
  if(o.solid)add(rc.polygon([[cx-w/2,y],[cx+w/2,y],[cx+b/2,y+h],[cx,y+h+e*0.4],[cx-b/2,y+h]],{stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0}));
  if(hh)curve([0,1,2,3,4,5,6].map(i=>[cx-w/2*Math.cos(i*Math.PI/6),y-hh*Math.sin(i*Math.PI/6)]),{strokeWidth:(o.sw||3.4)*0.8,roughness:1});
  ell(cx,y,w,e,{...sw,curveFitting:1,fill:'#fff',fillStyle:'solid'});
  if(o.water)[-0.22,0.08].forEach((d,i)=>curve([-0.3,-0.15,0,0.15,0.3].map((t,j)=>[cx+(t+d*0.5)*w*0.8,y+(i?1:-1)*e*0.14+(j%2?-1:1)*e*0.07]),{strokeWidth:2.2,roughness:0.8}));
  line(cx-w/2,y,cx-b/2,y+h,sw);line(cx+w/2,y,cx+b/2,y+h,sw);
  curve([[cx-b/2,y+h],[cx-b/4,y+h+e*0.3],[cx,y+h+e*0.4],[cx+b/4,y+h+e*0.3],[cx+b/2,y+h]],sw);};

// bvCup(cx, y, w, h, full): a small cup, y is the rim. A full cup is black.
const bvCup=(cx,y,w,h,full,sw=1.6)=>{const b=w*0.66,p=[[cx-w/2,y],[cx-b/2,y+h],[cx+b/2,y+h],[cx+w/2,y]];
  if(full)add(rc.polygon(p,O({fill:INK,fillStyle:'solid',strokeWidth:sw,roughness:0.6})));
  else add(rc.linearPath(p,O({strokeWidth:sw,roughness:0.6})));};

// bvTap(x, y, s, {pipe}): a tap on a pipe that comes from the left. x,y is the top left of the tap.
// Returns [x, y] just under the spout.
const bvTap=(x,y,s=1,o={})=>{const P=(a,b)=>[x+a*s,y+b*s],w={strokeWidth:3.4,roughness:1};
  if(o.pipe){line(x-o.pipe,y+8*s,x-20*s,y+8*s,w);line(x-o.pipe,y+44*s,x-20*s,y+44*s,w);}
  rect(x-20*s,y-14*s,22*s,80*s,w);
  curve([P(2,0),P(80,0),P(150,4),P(196,40),P(202,100)],w);curve([P(2,52),P(80,52),P(120,54),P(140,70),P(144,100)],w);
  line(...P(136,101),...P(210,101),w);
  line(...P(66,0),...P(66,-38),w);line(...P(86,0),...P(86,-38),w);
  add(rc.rectangle(x+22*s,y-60*s,108*s,22*s,O({strokeWidth:3.2,roughness:1,fill:'#fff',fillStyle:'solid'})));
  return P(173,104);};

// bvDrop(cx, cy, r): one drop, cy is the middle of its round part.
const bvDrop=(cx,cy,r,o={})=>curve([[cx,cy-r*2],[cx-r*0.55,cy-r*0.8],[cx-r,cy+r*0.1],[cx-r*0.6,cy+r*0.85],[cx,cy+r],[cx+r*0.6,cy+r*0.85],[cx+r,cy+r*0.1],[cx+r*0.55,cy-r*0.8],[cx,cy-r*2]],{strokeWidth:3,roughness:0.7,...o});

// bvClock(cx, cy, r, hour, minute)
const bvClock=(cx,cy,r,h,m=0)=>{ell(cx,cy,r*2,r*2,{strokeWidth:3.4,roughness:1.1});
  const hand=(a,l,w)=>line(cx,cy,cx+Math.sin(a)*l,cy-Math.cos(a)*l,{strokeWidth:w,roughness:0.8});
  hand((h%12+m/60)*Math.PI/6,r*0.48,5);hand(m*Math.PI/30,r*0.74,3.2);};

const bvTick=(x,y,k=1)=>{line(x-24*k,y,x-6*k,y+20*k,{strokeWidth:5});line(x-6*k,y+20*k,x+28*k,y-26*k,{strokeWidth:5});};
const bvCross=(x,y,k=1)=>{line(x-22*k,y-22*k,x+22*k,y+22*k,{strokeWidth:5});line(x+22*k,y-22*k,x-22*k,y+22*k,{strokeWidth:5});};
