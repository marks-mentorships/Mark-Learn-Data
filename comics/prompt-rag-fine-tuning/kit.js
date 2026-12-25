// Drawings that several pages of this comic share. Loaded after tools/comic-kit.js.

const kWhite={fill:'#fff',fillStyle:'solid'};
// the chatbot: a screen with a face. (cx,by) is the middle of its foot, 300*s wide and 290*s high. cap: it went to school
const kBot=(cx,by,s,o={})=>{const w=300*s,h=225*s,x=cx-w/2,y=by-290*s,sw=Math.max(2.6,3.6*s),lk=(o.look||0)*12*s;
  rect(cx-22*s,y+h,44*s,48*s,{...kWhite,strokeWidth:sw});ell(cx,by-10*s,170*s,30*s,{...kWhite,strokeWidth:sw});
  rect(x,y,w,h,{...kWhite,strokeWidth:sw});line(x,y+42*s,x+w,y+42*s,{strokeWidth:sw*0.75});
  [0,1,2].forEach(i=>ell(x+(26+i*26)*s,y+21*s,13*s,13*s,{strokeWidth:Math.max(1.8,2*s)}));
  [-46,46].forEach(d=>ell(cx+d*s+lk,y+112*s,22*s,34*s,{fill:INK,fillStyle:'solid',strokeWidth:1.4}));
  const my=y+165*s;
  if(o.mood==='unsure')curve([[cx-34*s+lk,my+8*s],[cx-8*s+lk,my-6*s],[cx+34*s+lk,my+6*s]],{strokeWidth:sw});
  else curve([[cx-42*s+lk,my-4*s],[cx+lk,my+20*s],[cx+42*s+lk,my-4*s]],{strokeWidth:sw});
  if(o.cap){const c=y-34*s;add(rc.polygon([[cx-70*s,c+14*s],[cx+70*s,c+14*s],[cx+70*s,y+4*s],[cx-70*s,y+4*s]],O({fill:INK,fillStyle:'solid',strokeWidth:2})));
    add(rc.polygon([[cx-150*s,c],[cx,c-50*s],[cx+150*s,c],[cx,c+46*s]],O({fill:INK,fillStyle:'solid',strokeWidth:2})));
    curve([[cx+140*s,c],[cx+152*s,c+40*s],[cx+146*s,c+84*s]],{strokeWidth:sw});ell(cx+146*s,c+94*s,18*s,26*s,{fill:INK,fillStyle:'solid'});}};
// the front desk: a top board and a front
const kDesk=(x,y,w,h)=>{rect(x+18,y+26,w-36,h-26,{...kWhite,strokeWidth:3.2});rect(x,y,w,28,{...kWhite,strokeWidth:3.4});};
// a sheet with a folded corner. Without ls it gets grey scribbles
const kNote=(x,y,w,h,ls,size=40)=>{const f=Math.min(60,w*0.16);
  add(rc.polygon([[x,y],[x+w-f,y],[x+w,y+f],[x+w,y+h],[x,y+h]],O({...kWhite,strokeWidth:3.2})));
  line(x+w-f,y,x+w-f,y+f,{strokeWidth:2.4});line(x+w-f,y+f,x+w,y+f,{strokeWidth:2.4});
  if(ls)ls.forEach((l,i)=>text(l,x+w/2,y+h/2+size*0.35+(i-(ls.length-1)/2)*size*1.35,size));
  else for(let i=0,n=Math.max(3,Math.floor(h/48));i<n;i++)line(x+w*0.14,y+h*(0.28+0.58*i/(n-1)),x+w*[0.72,0.86,0.6][i%3],y+h*(0.28+0.58*i/(n-1)),{strokeWidth:2.6,stroke:GREY});};
// the library: shelves full of pages that stand upright. gaps: [[row,index],...] are empty places. Returns the middle of each gap
const kShelf=(x,y,w,h,rows,n,gaps=[])=>{const rh=h/rows,pw=(w-24)/n,out=[];rect(x,y,w,h,{...kWhite,strokeWidth:3.6});
  for(let r=0;r<rows;r++){const b=y+rh*(r+1);if(r<rows-1)line(x,b,x+w,b,{strokeWidth:3.2});
    for(let i=0;i<n;i++){const px=x+12+i*pw,ph=rh*[0.74,0.66,0.78,0.7,0.62][(i*3+r)%5],gap=gaps.some(g=>g[0]===r&&g[1]===i);
      if(gap){out.push([px+pw/2,b-ph/2]);add(rc.rectangle(px+4,b-ph,pw-8,ph-4,O({stroke:GREY,strokeWidth:2,strokeLineDash:[9,8],roughness:0.6})));}
      else{rect(px+3,b-ph,pw-6,ph-3,{strokeWidth:2.2,roughness:0.9});line(px+pw*0.3,b-ph*0.78,px+pw*0.7,b-ph*0.78,{strokeWidth:1.8,stroke:GREY});}}}
  return out;};
// the blackboard: a dark frame line inside another one, on two legs
const kBoard=(x,y,w,h,leg=0)=>{if(leg)[0.14,0.86].forEach(k=>line(x+w*k,y+h,x+w*(k<0.5?k-0.05:k+0.05),y+h+leg,{strokeWidth:4}));
  rect(x,y,w,h,{...kWhite,strokeWidth:4.5});rect(x+14,y+14,w-28,h-28,{strokeWidth:2});};
// a dog that looks left or right (dir -1 or 1). (cx,gy) is the ground under its middle, about 230*s wide
const kDog=(cx,gy,s,dir=1)=>{const P=(a,b)=>[cx+a*s*dir,gy-b*s],sw=Math.max(2.6,3.4*s);
  [[-62,0],[-40,0],[42,0],[62,0]].forEach(([a,b],i)=>{line(...P(a,80),...P(a+(i%2?4:-4),b),{strokeWidth:sw});});
  ell(...P(0,98),170*s,74*s,{...kWhite,strokeWidth:sw});
  curve([P(-78,112),P(-108,140),P(-112,172)],{strokeWidth:sw});
  ell(...P(90,152),84*s,72*s,{...kWhite,strokeWidth:sw});ell(...P(124,142),40*s,28*s,{...kWhite,strokeWidth:sw});
  ell(...P(140,146),12*s,10*s,{fill:INK,fillStyle:'solid'});ell(...P(98,162),9*s,12*s,{fill:INK,fillStyle:'solid'});
  curve([P(72,184),P(48,176),P(50,130),P(66,140)],{strokeWidth:sw});};
const kTick=(x,y,k=1)=>{line(x-26*k,y,x-8*k,y+20*k,{strokeWidth:5});line(x-8*k,y+20*k,x+28*k,y-26*k,{strokeWidth:5});};
const kCross=(x,y,k=1)=>{line(x-22*k,y-22*k,x+22*k,y+22*k,{strokeWidth:5});line(x+22*k,y-22*k,x-22*k,y+22*k,{strokeWidth:5});};
