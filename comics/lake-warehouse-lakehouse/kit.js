// Shared drawings of this comic. A page loads it after tools/comic-kit.js with a second "// kit:" line.
// The water is the lake, a cylinder is the warehouse, a house on stilts with a list on its wall is the lakehouse.

// lWave(x1, x2, y): the surface of the water.
const lWave=(x1,x2,y,o={})=>{const n=Math.max(2,Math.round((x2-x1)/45)),p=[];
  for(let i=0;i<=n;i++)p.push([x1+(x2-x1)*i/n,y+(i%2?-9:9)]);return curve(p,Object.assign({strokeWidth:3,roughness:0.8},o));};
// lFolder(x, y, w, h, name): a folder with a tab that carries its name.
const lFolder=(x,y,w,h,name)=>{const t=name.length*22+50;rect(x,y,w,h,{strokeWidth:2.6,stroke:GREY});
  line(x,y,x+12,y-62,{strokeWidth:2.6,stroke:GREY});line(x+12,y-62,x+t,y-62,{strokeWidth:2.6,stroke:GREY});line(x+t,y-62,x+t+12,y,{strokeWidth:2.6,stroke:GREY});
  text(name,x+t/2+6,y-16,42,'middle',GREY);};
// lFile(x, y, w, h, lines, {size, dash, color, rot}): a file with its name on it. dash: the file is not there yet. rot: degrees.
const lFile=(x,y,w,h,ls,o={})=>{const sz=o.size||40,c=o.dash?GREY:(o.color||INK),lh=sz*1.25;
  const parts=[rect(x,y,w,h,{strokeWidth:o.dash?2.2:2.8,stroke:c,roughness:1.1,fill:'#fff',fillStyle:'solid',strokeLineDash:o.dash?[12,12]:null}),
    ...ls.map((l,i)=>text(l,x+w/2,y+h/2+sz*0.33+(i-(ls.length-1)/2)*lh,sz,'middle',c))];
  if(o.rot)parts.forEach(n=>n.setAttribute('transform',`rotate(${o.rot} ${x+w/2} ${y+h/2})`));};
// lHouse(x, y, w, h, {roof, stilts}): walls from y to y+h, the roof above y, the poles below y+h.
const lHouse=(x,y,w,h,o={})=>{const r=o.roof||110,s=o.stilts||0;
  if(s)[0.08,0.92].forEach(f=>{line(x+w*f-9,y+h,x+w*f-9,y+h+s,{strokeWidth:2.8});line(x+w*f+9,y+h,x+w*f+9,y+h+s,{strokeWidth:2.8});});
  rect(x,y,w,h,{strokeWidth:3.2,fill:'#fff',fillStyle:'solid'});
  line(x-w*0.07,y,x+w/2,y-r,{strokeWidth:3.2});line(x+w/2,y-r,x+w*1.07,y,{strokeWidth:3.2});line(x-w*0.07,y,x+w*1.07,y,{strokeWidth:3.2});};
// lList(x, y, w, title, rows, {size, lh}): a sheet of paper with a title, a line and one row per file. Returns the bottom y.
const lList=(x,y,w,title,rows,o={})=>{const sz=o.size||40,lh=o.lh||sz*1.3,h=sz*1.9+rows.length*lh+sz*0.5,c=o.color||INK;
  rect(x,y,w,h,{strokeWidth:2.8,stroke:c,fill:'#fff',fillStyle:'solid',roughness:1.1});
  if(o.hl)highlight(x+12,y+12,w-24,sz*1.35);
  text(title,x+w/2,y+sz*1.3,sz,'middle',c);line(x+14,y+sz*1.7,x+w-14,y+sz*1.7,{strokeWidth:2,stroke:c});
  rows.forEach((r,i)=>text(r,x+20,y+sz*1.9+(i+0.75)*lh,sz,'start',c));return y+h;};
// lTable(x, y, cols, rows, {size, rh}): cols = [[header, width, 'end'?]], a header row with a line under it. Returns the bottom y.
const lTable=(x,y,cols,rows,o={})=>{const sz=o.size||40,rh=o.rh||sz*1.5,w=cols.reduce((a,c)=>a+c[1],0),h=rh*(rows.length+1);
  rect(x,y,w,h,{strokeWidth:2.8,fill:'#fff',fillStyle:'solid',roughness:1.1});line(x,y+rh,x+w,y+rh,{strokeWidth:2.2});
  let cx=x;cols.forEach(([n,cw,al],i)=>{const e=al==='end',tx=e?cx+cw-16:cx+16;
    text(n,tx,y+rh*0.5+sz*0.33,sz,e?'end':'start',GREY);rows.forEach((r,j)=>text(String(r[i]),tx,y+rh*(j+1.5)+sz*0.33,sz,e?'end':'start'));cx+=cw;});return y+h;};
