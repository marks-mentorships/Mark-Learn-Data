// Shared pictures of "Hash, mask, encrypt": the card with the number and what happens to it.
const hmTick=(x,y,k=1)=>{line(x-24*k,y+2*k,x-6*k,y+22*k,{strokeWidth:5});line(x-6*k,y+22*k,x+30*k,y-24*k,{strokeWidth:5});};
const hmCross=(x,y,k=1)=>{line(x-22*k,y-22*k,x+22*k,y+22*k,{strokeWidth:5});line(x+22*k,y-22*k,x-22*k,y+22*k,{strokeWidth:5});};
// the card, centred on cx,cy. tape:true covers all but the last three digits
const hmCard=(cx,cy,w,o={})=>{const h=o.h||w*0.32,z=w*0.13,y=cy+z*0.33;
  rect(cx-w/2,cy-h/2,w,h,{strokeWidth:3.4,fill:'#fff',fillStyle:'solid'});
  text('0123',cx-w*0.296,y,z);text('456',cx+w*0.003,y,z);text('789',cx+w*0.298,y,z);
  if(o.tape){const a=cx-w*0.45,b=cx+w*0.155,t=cy-z*0.78,u=cy+z*0.72,q=z*0.18;
    const pts=[[a,t+6],[b,t-6],[b-q,t+(u-t)*0.25],[b,t+(u-t)*0.5],[b-q,t+(u-t)*0.75],[b,u-6],[a,u+6],[a+q,t+(u-t)*0.75],[a,t+(u-t)*0.5],[a+q,t+(u-t)*0.25]];
    add(rc.polygon(pts,O({stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0})));
    add(rc.polygon(pts,O({strokeWidth:3,roughness:0.8,fill:'#999',fillStyle:'hachure',hachureGap:Math.max(9,z*0.16),fillWeight:1.6})));}};
// a strip of paper with a text on it, torn at the right end
const hmStrip=(cx,cy,w,s,z=52)=>{const h=z*1.75,l=cx-w/2,r=cx+w/2,t=cy-h/2,b=cy+h/2;
  add(rc.polygon([[l,t],[r,t],[r-14,t+h*0.25],[r+4,t+h*0.5],[r-14,t+h*0.75],[r,b],[l,b]],O({strokeWidth:3,roughness:0.9,fill:'#fff',fillStyle:'solid'})));
  text(s,cx-4,cy+z*0.33,z);};
// the grinder: funnel on top, crank on the right. x,y,w,h is the body
const hmGrinder=(x,y,w,h,o={})=>{const c=x+w/2;
  add(rc.polygon([[c-w*0.42,y-h*0.42],[c+w*0.42,y-h*0.42],[c+w*0.16,y],[c-w*0.16,y]],O({strokeWidth:3.4,fill:'#fff',fillStyle:'solid'})));
  rect(x,y,w,h,{strokeWidth:3.6,fill:'#fff',fillStyle:'solid'});
  if(!o.noCrank){const k=Math.min(w,h)*0.3;line(x+w,y+h*0.45,x+w+k*0.7,y+h*0.45,{strokeWidth:5});line(x+w+k*0.7,y+h*0.45,x+w+k*0.7,y+h*0.45-k,{strokeWidth:5});
    ell(x+w+k*0.7,y+h*0.45-k-16,34,34,{strokeWidth:3.4,fill:'#fff',fillStyle:'solid'});}};
const hmLock=(cx,cy,s=1)=>{curve([[cx-34*s,cy-28*s],[cx-34*s,cy-70*s],[cx,cy-98*s],[cx+34*s,cy-70*s],[cx+34*s,cy-28*s]],{strokeWidth:6*Math.sqrt(s)});
  rect(cx-54*s,cy-30*s,108*s,88*s,{strokeWidth:3.4,fill:'#fff',fillStyle:'solid'});
  ell(cx,cy+4*s,20*s,20*s,{fill:INK,fillStyle:'solid'});line(cx,cy+6*s,cx,cy+34*s,{strokeWidth:6*s});};
// a key, ring on the left, about 300*s wide, centred on cx,cy
const hmKey=(cx,cy,s=1)=>{const w={strokeWidth:6*Math.sqrt(s),roughness:1};ell(cx-95*s,cy,110*s,110*s,{...w,fill:'#fff',fillStyle:'solid'});ell(cx-95*s,cy,48*s,48*s,w);
  line(cx-40*s,cy,cx+150*s,cy,w);[[150,44],[112,34],[78,44]].forEach(([x,d])=>line(cx+x*s,cy,cx+x*s,cy+d*s,w));};
// a cloakroom ticket: a half-round notch in the middle of each short side
const hmTicket=(cx,cy,w,s,z=46)=>{const h=z*2,l=cx-w/2,r=cx+w/2,t=cy-h/2,b=cy+h/2,n=z*0.32;
  add(rc.polygon([[l+n,t],[r-n,t],[r,t+n],[r,b-n],[r-n,b],[l+n,b],[l,b-n],[l,t+n]],O({strokeWidth:3,fill:'#fff',fillStyle:'solid'})));
  [[l,1],[r,-1]].forEach(([x,d])=>{rect(x-4,cy-z*0.3,8,z*0.6,{stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0});curve([[x,cy-z*0.3],[x+d*z*0.26,cy],[x,cy+z*0.3]],{strokeWidth:3,roughness:0.8});});text(s,cx,cy+z*0.33,z);};
// a box with a lid and a lock. x,y,w,h is the body
const hmBox=(x,y,w,h,k=1)=>{rect(x,y,w,h,{strokeWidth:3.6,fill:'#fff',fillStyle:'solid'});rect(x-14,y-h*0.2,w+28,h*0.2,{strokeWidth:3.6,fill:'#fff',fillStyle:'solid'});
  hmLock(x+w/2,y+26*k,k*0.8);};
const hmScribble=(x,y,w=150,c=GREY)=>curve([0,1,2,3,4,5,6].map(i=>[x+i*w/6,y+(i%2?-10:8)]),{strokeWidth:2.6,stroke:c});
