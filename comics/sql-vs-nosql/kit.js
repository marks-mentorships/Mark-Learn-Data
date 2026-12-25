// Helpers for this comic only. A page loads it with a second line "// kit: comics/sql-vs-nosql/kit.js".
// A table is a header row and a line under it. A document is a sheet of paper with a folded corner.
// tab(x,y,name,[[header,width,'end'?]],rows,{size,hh,rh,hi:[row,col],hn:rows,hw}): name above, y is the top of the box. Returns {x,y,r,b,cx(col),ry(row)}.
const tab=(x,y,name,cols,rows,o={})=>{const sz=o.size||42,hh=o.hh||64,rh=o.rh||72,sw=o.sw||3,xs=[];let t=x;cols.forEach(c=>{xs.push(t);t+=c[1];});
  const w=t-x,h=hh+rh*rows.length;rect(x,y,w,h,{strokeWidth:sw,fill:'#fff',fillStyle:'solid'});
  if(o.hi)highlight(xs[o.hi[1]]+8,y+hh+rh*o.hi[0]+8,(o.hw||cols[o.hi[1]][1])-16,rh*(o.hn||1)-14);
  line(x,y+hh,t,y+hh,{strokeWidth:sw*0.8});if(name)text(name,x+4,y-26,o.ns||sz+2,'start');
  cols.forEach((c,i)=>{const end=c[2]==='end',tx=end?xs[i]+c[1]-20:xs[i]+18,a=end?'end':'start';text(c[0],tx,y+hh/2+sz*0.27,sz,a,GREY);
    rows.forEach((q,j)=>text(q[i],tx,y+hh+rh*j+rh/2+sz*0.33,sz,a,q[i]==='NULL'?GREY:INK));});
  return {x,y,r:t,b:y+h,cx:i=>xs[i]+cols[i][1]/2,ry:j=>y+hh+rh*(j+0.5)};};
// paper(x,y,w,h,{fold,sw,stroke,dash}): an empty sheet with a folded corner at the top right.
const paper=(x,y,w,h,o={})=>{const f=o.fold||Math.min(70,w*0.2),sw=o.sw||3.2,S=O({strokeWidth:sw,roughness:1.1,stroke:o.stroke||INK});
  add(rc.polygon([[x,y],[x+w-f,y],[x+w,y+f],[x+w,y+h],[x,y+h]],Object.assign({},S,{fill:'#fff',fillStyle:'solid'})));
  add(rc.linearPath([[x+w-f,y],[x+w-f,y+f],[x+w,y+f]],Object.assign({},S,{strokeWidth:sw*0.8})));};
// num(n,x,y): a number in a white circle.
const num=(n,x,y,r=29)=>{ell(x,y,r*2,r*2,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});text(String(n),x,y+r*0.5,r*1.4);};
const tickAt=(x,y,k=1)=>{line(x-24*k,y,x-6*k,y+22*k,{strokeWidth:5});line(x-6*k,y+22*k,x+34*k,y-30*k,{strokeWidth:5});};
const crossAt=(x,y,k=1)=>{line(x-24*k,y-24*k,x+24*k,y+24*k,{strokeWidth:5});line(x+24*k,y-24*k,x-24*k,y+24*k,{strokeWidth:5});};
const star=(x,y,r)=>add(rc.polygon([...Array(10)].map((_,i)=>{const a=-Math.PI/2+i*Math.PI/5,q=i%2?r*0.45:r;return [x+Math.cos(a)*q,y+Math.sin(a)*q];}),O({fill:INK,fillStyle:'solid',strokeWidth:2,roughness:0.8})));
// can(x,y,w,h,e): a database as a cylinder. Like cyl(), but the lid is flatter and always meets the walls. e is the height of the lid.
const can=(x,y,w,h,e=90,o={})=>{const c=Object.assign({strokeWidth:3.6,roughness:1},o),r=e/2,at=a=>[x+w/2+Math.cos(a)*w/2,y+r+Math.sin(a)*r];
  curve([...Array(33)].map((_,i)=>at(i*Math.PI/16)),c);line(x,y+r,x,y+h-r,c);line(x+w,y+r,x+w,y+h-r,c);
  curve([...Array(17)].map((_,i)=>{const [a,b]=at(Math.PI-i*Math.PI/16);return [a,b+h-e];}),c);};
