// Comic kit: shared helpers for comic pages (1500x2000 portrait, one panel per page).
// A page loads it with the header line "// kit: tools/comic-kit.js". It runs after the render.mjs helpers
// (rect ell line curve arrow highlight text signature person lines cyl frame, INK GREY BLUE VIOLET).

// cWrap(s, maxW, size): split s into lines no wider than maxW px ("\n" forces a break).
// Architects Daughter averages ~0.5em per character, so this is an estimate: leave some margin.
const cWrap=(s,maxW,size)=>{const max=Math.max(4,Math.floor(maxW/(size*0.52))),out=[];
  String(s).split('\n').forEach(para=>{let cur='';para.split(' ').forEach(w=>{const t=cur?cur+' '+w:w;
    if(t.length>max&&cur){out.push(cur);cur=w;}else cur=t;});out.push(cur);});return out;};
const cWidth=(s,size)=>s.length*size*0.5;

// cCaption(s, y, {size:64, maxW:1300, x:W/2, anchor:'middle', color:INK}): narration lines, first baseline at y.
// Returns the y just below the last line, so the next thing can start there.
const cCaption=(s,y=170,o={})=>{const size=o.size||64,lh=size*1.3,ls=cWrap(s,o.maxW||1300,size);
  ls.forEach((l,i)=>text(l,o.x||W/2,y+i*lh,size,o.anchor||'middle',o.color||INK));return y+(ls.length-1)*lh+size*0.6;};

// cBubble(s, cx, cy, {to:[x,y], size:52, maxW:560, think:false}): white oval speech bubble centred on cx,cy,
// with a tail to `to`: point it just above the speaker's hair, [x, groundY-790*s]. think:true draws a trail of small circles instead.
// Draw bubbles after the people, so they sit on top. Returns {w,h} of the oval.
const cBubble=(s,cx,cy,o={})=>{const size=o.size||52,lh=size*1.25,ls=cWrap(s,o.maxW||560,size);
  const tw=Math.max(...ls.map(l=>cWidth(l,size))),th=ls.length*lh,w=tw*1.22+110,h=th*1.2+100;let rx=w/2,ry=h/2;
  const oval=ell(cx,cy,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3});
  if(o.to){const [tx,ty]=o.to,a=Math.atan2((ty-cy)/ry,(tx-cx)/rx),d=0.2,at=(t,k)=>[cx+Math.cos(t)*rx*k,cy+Math.sin(t)*ry*k];
    if(o.think){const [ex,ey]=at(a,1);[[0.22,34],[0.5,24],[0.78,15]].forEach(([f,r])=>ell(ex+(tx-ex)*f,ey+(ty-ey)*f,r,r*0.85,{strokeWidth:2.4}));}
    else{// rough.js draws the oval up to 8% off w,h, so join the tail to the outline it really drew
      const b=oval.lastChild.getBBox();rx=b.width/2;ry=b.height/2;
      const p1=at(a-d,1),p2=at(a+d,1),c=d-0.015;
      // white wedge hides the oval's outline where the tail joins it (a hair narrower, so the ink overlaps), then the two tail edges are inked
      add(rc.polygon([at(a-c,0.85),at(a+c,0.85),at(a+c,1),[tx,ty],at(a-c,1)],{stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0}));
      curve([p1,[(p1[0]*0.45+tx*0.55),(p1[1]*0.45+ty*0.55)-6],[tx,ty]],{strokeWidth:3,roughness:1});
      curve([p2,[(p2[0]*0.45+tx*0.55),(p2[1]*0.45+ty*0.55)+6],[tx,ty]],{strokeWidth:3,roughness:1});}}
  const y0=cy-th/2+size*0.82;ls.forEach((l,i)=>text(l,cx,y0+i*lh,size));return {w,h};};

// cLabel(s, x, y, {side:'right'|'left', size:44}): a short dash then a name, e.g. cLabel('an, analyst', ...).
// Put it beside a person's body, at the side away from the other figures.
const cLabel=(s,x,y,o={})=>{const sz=o.size||44,L=o.side==='left'?-1:1;
  line(x,y-sz*0.3,x+L*60,y-sz*0.3,{strokeWidth:2.6,roughness:1});text(s,x+L*80,y,sz,L>0?'start':'end',o.color||INK);};

// cChapter(label, title, sub): top half of a chapter opener page. Uses the page's one violet swipe (behind label).
// Returns the y below the text; draw the chapter's opening doodle under it.
const cChapter=(label,title,sub)=>{const ls=cWrap(title,1250,100),lw=cWidth(label,64);
  highlight(W/2-lw/2-30,262,lw+60,82);text(label,W/2,320,64);
  ls.forEach((l,i)=>text(l,W/2,500+i*125,100));
  let y=500+(ls.length-1)*125+60;if(sub)y=cCaption(sub,y+70,{size:50,color:GREY});return y;};
