// Helpers for this comic only. A page loads it with a second line "// kit: comics/acid-vs-eventual/kit.js".
// one night: a box with the day and its state. Booked nights are hatched.
const night=(x,y,w,h,day,state,o={})=>{const b=state==='booked',ds=o.day||54,ss=o.size||38;
  rect(x,y,w,h,b?{fill:'#cfcfcf',fillStyle:'hachure',hachureGap:15,fillWeight:1.4,strokeWidth:o.sw||3}:{fill:'#fff',fillStyle:'solid',strokeWidth:o.sw||3});
  text(day,x+w/2,y+h*0.47,ds);text(state,x+w/2,y+h*0.85,ss);};
// strip: 6, 7, 8 july are booked, 9 july has the state you give. x,y is the top left, w one box.
const strip=(x,y,w,h,last,o={})=>{['6','7','8'].forEach((d,i)=>night(x+i*w,y,w,h,d,'booked',o));
  if(o.mark)highlight(x+3*w+10,y+10,w-20,h-20);
  if(!o.mark)night(x+3*w,y,w,h,'9',last,o);else{rect(x+3*w,y,w,h,{strokeWidth:o.sw||3});text('9',x+3.5*w,y+h*0.47,o.day||54);text(last,x+3.5*w,y+h*0.85,o.size||38);}};
// the row A C I D. `on` is the first marked letter, n how many letters are marked.
const acid=(x,y,on,n=1)=>{const z=120,g=16;highlight(x+on*(z+g)+12,y+12,n*z+(n-1)*g-24,z-24);
  ['A','C','I','D'].forEach((l,i)=>{const c=i>=on&&i<on+n;rect(x+i*(z+g),y,z,z,{strokeWidth:c?4:2,stroke:c?INK:GREY});text(l,x+i*(z+g)+z/2,y+88,84,'middle',c?INK:GREY);});};
const tickAt=(x,y,k=1)=>{curve([[x-30*k,y],[x-14*k,y+20*k],[x-6*k,y+28*k]],{strokeWidth:5});curve([[x-6*k,y+28*k],[x+14*k,y-8*k],[x+42*k,y-34*k]],{strokeWidth:5});};
const crossAt=(x,y,k=1)=>{line(x-24*k,y-24*k,x+24*k,y+24*k,{strokeWidth:5});line(x+24*k,y-24*k,x-24*k,y+24*k,{strokeWidth:5});};
const boltAt=(x,y,k=1)=>add(rc.polygon([[x+10*k,y-70*k],[x-40*k,y+12*k],[x-6*k,y+12*k],[x-20*k,y+75*k],[x+42*k,y-14*k],[x+8*k,y-14*k],[x+38*k,y-70*k]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3.4})));
