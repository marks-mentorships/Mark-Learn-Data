// Shared helpers of this comic: the same night job in a house (VM), a flat (container) or a hotel room (serverless).

// the job card, centred on cx,cy; two lines when `sub` is given
const vJob=(cx,cy,w,o={})=>{const z=o.size||w*0.14,h=o.h||(o.sub?z*3.1:z*1.9);
  rect(cx-w/2,cy-h/2,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3});
  if(o.sub){text('night_job.py',cx,cy-z*0.15,z);text(o.sub,cx,cy+z*1.1,z*0.9);}else text('night_job.py',cx,cy+z*0.33,z);};

// a broom: one chore that stays with you. x,y is the middle of its foot, h its height
const vBroom=(x,y,h,o={})=>{const w=h*0.36,t=y-h*0.36;line(x,t,x,y-h,{strokeWidth:Math.max(3,h*0.045),roughness:0.8,...o});
  add(rc.polygon([[x-w*0.24,t],[x+w*0.24,t],[x+w/2,y],[x-w/2,y]],O({strokeWidth:2.6,roughness:1,fill:'#fff',fillStyle:'solid',...o})));
  [-0.2,0,0.2].forEach(k=>line(x+w*k*0.6,t+h*0.08,x+w*k*1.5,y-3,{strokeWidth:2,roughness:0.6,...o}));};
const vBrooms=(n,cx,y,h,gap=h*0.52)=>{for(let i=0;i<n;i++)vBroom(cx+(i-(n-1)/2)*gap,y,h);};

// a house: walls x,y,w,h with a roof of height r above them
const vHouse=(x,y,w,h,r,o={})=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6,...o});
  const e=w*0.07;add(rc.polygon([[x-e,y],[x+w/2,y-r],[x+w+e,y]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3.6,...o})));};

// a block of flats, flat roof. Returns the flats as [x,y,w,h], row by row from the top
const vFlats=(x,y,w,h,cols,rows,o={})=>{const p=o.pad||w*0.05,cw=(w-p*(cols+1))/cols,ch=(h-p*(rows+1))/rows,out=[];
  rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});line(x-w*0.04,y,x+w*1.04,y,{strokeWidth:5});
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++)out.push([x+p+c*(cw+p),y+p+r*(ch+p),cw,ch]);return out;};

// a hotel: a tall front with a sign, windows of rooms nobody lives in (dashed), one room with a light
const vHotel=(x,y,w,h,o={})=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3.6});const z=w*0.15;
  rect(x+w*0.24,y-z*1.35,w*0.52,z*1.35,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text('hotel',x+w/2,y-z*0.4,z);
  const cw=w*0.2,ch=h*0.17;[0.1,0.4,0.7].forEach(k=>[0.07,0.72].forEach(r=>rect(x+w*k,y+h*r,cw,ch,{strokeWidth:2.2,stroke:GREY,strokeLineDash:[9,9],roughness:0.8})));};

// a suitcase with its handle; x,y is the top left corner of the case
const vCase=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});
  curve([[x+w*0.38,y],[x+w*0.4,y-h*0.16],[x+w*0.6,y-h*0.16],[x+w*0.62,y]],{strokeWidth:3.4});};
