// Helpers for this comic only. A page loads it with a second line "// kit: comics/append-overwrite-merge/kit.js".
// one booking on a card: the id on the left, a value on the right
const bCard=(x,y,w,h,id,val='',o={})=>{const z=o.size||h*0.5;
  if(o.dash)rect(x,y,w,h,{strokeWidth:2.6,stroke:GREY,strokeLineDash:[12,12],roughness:0.8});
  else rect(x,y,w,h,o.clear?{strokeWidth:3.2}:{fill:'#fff',fillStyle:'solid',strokeWidth:3.2});
  const c=o.color||INK;if(!val){text(String(id),x+w/2,y+h/2+z*0.35,z,'middle',c);return;}
  text(String(id),x+22,y+h/2+z*0.35,z,'start',c);text(val,x+w-22,y+h/2+z*0.35,z,'end',c);};
// append: a pile of cards that stands on y. rows[0] is the lowest card. Returns the y of the highest edge.
const pile=(x,y,w,h,rows,o={})=>{const d=[0,9,-7,5,-10,8,-3,10,-6,4],from=o.mark??99,n=rows.length;
  if(from<n)highlight(x-26,y-n*h-10,w+52,(n-from)*h+8);
  rows.forEach((r,i)=>bCard(x+d[i%10]*(o.wob??1),y-(i+1)*h,w,h-6,r[0],r[1],{size:o.size,clear:i>=from}));
  if(o.floor!==false)line(x-45,y+4,x+w+45,y+4,{strokeWidth:3.6});return y-n*h;};
// overwrite: an open box with a day on the front. rows lie inside, the highest first. x,y is the top left of the walls.
const dayBox=(x,y,w,h,day,rows=[],o={})=>{const c=o.stroke||INK,f=Math.min(70,w*0.16),lab=o.lab||44,p=lab*1.6,q={strokeWidth:o.sw||4,stroke:c};
  line(x,y,x-f,y-f*0.6,q);line(x+w,y,x+w+f,y-f*0.6,q);
  line(x,y,x,y+h,q);line(x+w,y,x+w,y+h,q);line(x,y+h,x+w,y+h,q);line(x,y+h-p,x+w,y+h-p,{strokeWidth:2.4,stroke:c});
  text(day,x+w/2,y+h-p/2+lab*0.16,lab,'middle',c);
  const ch=o.ch||84,m=o.m||24;rows.forEach((r,i)=>bCard(x+m,y+h-p-14-(rows.length-i)*(ch+8),w-2*m,ch,r[0],r[1],{size:o.size,color:c}));};
// merge: a rack with one numbered slot per id. rows: [id, value or null for an empty slot]
const rack=(x,y,w,sh,rows,o={})=>{const tab=o.tab||110,z=o.size||sh*0.42;
  rect(x,y,w,sh*rows.length,{strokeWidth:4});line(x+tab,y,x+tab,y+sh*rows.length,{strokeWidth:2.6});
  rows.forEach(([id,v],i)=>{const sy=y+i*sh;if(i)line(x,sy,x+w,sy,{strokeWidth:3});text(String(id),x+tab/2,sy+sh/2+z*0.38,z*1.1);
    if(v)bCard(x+tab+18,sy+14,w-tab-36,sh-28,v,'',{size:o.vsize||z});});};
const tickAt=(x,y,k=1)=>{curve([[x-30*k,y],[x-14*k,y+20*k],[x-6*k,y+28*k]],{strokeWidth:5});curve([[x-6*k,y+28*k],[x+14*k,y-8*k],[x+42*k,y-34*k]],{strokeWidth:5});};
const crossAt=(x,y,k=1)=>{line(x-24*k,y-24*k,x+24*k,y+24*k,{strokeWidth:5});line(x+24*k,y-24*k,x-24*k,y+24*k,{strokeWidth:5});};
