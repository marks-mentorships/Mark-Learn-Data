// Helpers for this comic only. A page loads it with a second line "// kit: comics/star-vs-one-big-table/kit.js".
// The star is a table in the middle with three small ones around it. The big table is one very wide sheet.
const obPaper={fill:'#fff',fillStyle:'solid'};
// obTab(x,y,name,[[header,width,'end'?]],rows,{size,hh,rh,note,bleed}): name above, y is the top of the box.
// bleed: the sheet runs off the right page edge. Returns {x,y,r,b,cx(col),ry(row)}.
const obTab=(x,y,name,cols,rows,o={})=>{const sz=o.size||42,hh=o.hh||62,rh=o.rh||70,xs=[];let t=x;cols.forEach(c=>{xs.push(t);t+=c[1];});
  const h=hh+rh*rows.length,r=o.bleed?W+60:t;rect(x,y,r-x,h,{strokeWidth:3});line(x,y+hh,r,y+hh,{strokeWidth:2.4});
  if(name)text(name,x+4,y-32,sz+4,'start');if(o.note)text(o.note,t-4,y-32,40,'end',GREY);
  cols.forEach((c,i)=>{const end=c[2]==='end',tx=end?xs[i]+c[1]-20:xs[i]+18,a=end?'end':'start';
    if(i)line(xs[i],y,xs[i],y+h,{strokeWidth:1.4,stroke:GREY,roughness:0.6});
    text(c[0],tx,y+hh/2+sz*0.17,sz,a,GREY);rows.forEach((q,j)=>text(String(q[i]),tx,y+hh+rh*j+rh/2+sz*0.28,sz,a));});
  if(o.bleed)line(t,y,t,y+h,{strokeWidth:1.4,stroke:GREY,roughness:0.6});
  return {x,y,r:t,b:y+h,cx:i=>xs[i]+cols[i][1]/2,ry:j=>y+hh+rh*(j+0.5)};};
// obCard(cx,cy,w,h,name,size): a small table, only its name and two empty rows. Without a name: only the box and the lines.
const obCard=(cx,cy,w,h,name,size=44)=>{const x=cx-w/2,y=cy-h/2,hh=name?h*0.6:h*0.34;rect(x,y,w,h,Object.assign({strokeWidth:3},obPaper));
  line(x,y+hh,x+w,y+hh,{strokeWidth:2.2});if(name)text(name,cx,y+hh/2+size*0.3,size);
  line(x+w*0.08,y+(hh+h)/2,x+w*0.92,y+(hh+h)/2,{strokeWidth:1.6,stroke:GREY,roughness:0.6});};
// obStar(cx,cy,k,names,size): bookings in the middle, home above, guest and day below.
const obStar=(cx,cy,k,names=[],size=44)=>{const P=[[0,-235,230,125],[-235,235,230,125],[235,235,230,125]].map(a=>a.map(v=>v*k));
  P.forEach(([dx,dy])=>line(cx,cy,cx+dx,cy+dy,{strokeWidth:3.6}));obCard(cx,cy,300*k,160*k,names[0],size+4);
  P.forEach(([dx,dy,w,h],i)=>obCard(cx+dx,cy+dy,w,h,names[i+1],size));};
// obWide(x,y,w,h,nCols,nRows): the wide sheet, small and without words.
const obWide=(x,y,w,h,n=9,m=3)=>{rect(x,y,w,h,Object.assign({strokeWidth:3.2},obPaper));const hh=h/(m+1);line(x,y+hh,x+w,y+hh,{strokeWidth:2.4});
  for(let i=1;i<n;i++)line(x+w*i/n,y,x+w*i/n,y+h,{strokeWidth:1.6,stroke:GREY,roughness:0.6});
  for(let j=0;j<m;j++)for(let i=0;i<n;i++){const a=x+w*i/n+w/n*0.16,yy=y+hh*(j+1.5);line(a,yy,a+w/n*(0.45+((i*7+j*3)%4)*0.07),yy,{strokeWidth:2,roughness:1});}};
