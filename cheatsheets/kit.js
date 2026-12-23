// Cheat sheet kit: one A4 portrait page per course (2480x3508, A4 at 300 dpi, so 1 pt = 4.17 px).
// A sheet loads it with "// kit: cheatsheets/kit.js". It runs after the render.mjs helpers. Guide: cheatsheets/BRIEF.md
const CS={margin:100,gap:46,pad:40,code:40,desc:40,codeLh:50,descLh:50,head:112,itemGap:14,top:330,bottom:3325};

// csCode(s, x, y, size): one line of code in monospace (a system font: the renderer only embeds the handwriting font).
const csCode=(s,x,y,size=CS.code)=>{const t=text(s,x,y,size,'start');t.style.fontFamily="Menlo,'DejaVu Sans Mono',monospace";t.style.fontWeight='700';return t;};

const csLines=it=>[].concat(it[0]);
const csNatural=b=>CS.head+b.items.reduce((h,it)=>h+csLines(it).length*CS.codeLh+CS.descLh+CS.itemGap,0)+CS.pad/2;

// csBox(b, n, x, y, w, extra): one numbered box; extra = px added after every item. Returns its height.
const csBox=(b,n,x,y,w,extra=0)=>{const h=csNatural(b)+extra*b.items.length;
  rect(x,y,w,h,{strokeWidth:4.5,roughness:1.8});
  csFit.push([text(`${n}. ${b.title}`,x+CS.pad,y+70,58,'start',VIOLET),x+w-CS.pad]);
  let cy=y+CS.head+CS.code*0.85+extra/2;
  b.items.forEach(it=>{
    csLines(it).forEach(l=>{csFit.push([csCode(l,x+CS.pad,cy),x+w-CS.pad]);cy+=CS.codeLh;});
    csFit.push([text(it[1],x+CS.pad,cy,CS.desc,'start',GREY),x+w-CS.pad]);cy+=CS.descLh+CS.itemGap+extra;});
  return h;};
const csFit=[]; // [text element, right edge it must stay inside]

// csSheet({title, slug, sub, boxes}): the whole page. boxes: [{title, items:[[code, what it does], ...]}], code = string or array of lines.
// Boxes run down the left column, then the right one. The last box may have wide:true to span the page.
// Too much text throws, so render.mjs prints JS ERROR and saves nothing.
const csSheet=({title,slug,sub,boxes})=>{
  const count=boxes.reduce((n,b)=>n+b.items.length,0);
  if(boxes.length<4||boxes.length>7)throw Error(`${boxes.length} boxes, need 4 to 7`);
  if(count<20||count>35)throw Error(`${count} entries, need 20 to 35`);
  if(boxes.slice(0,-1).some(b=>b.wide))throw Error('only the last box may be wide');
  // title band and footer
  const mark=highlight(CS.margin,80,100,150);
  const t=text(title,CS.margin+40,195,130,'start'),c=text('cheat sheet',0,195,84,'start');
  csFit.push([text(sub,CS.margin+10,285,44,'start',GREY),W-CS.margin]);
  line(CS.margin,3368,W-CS.margin,3368,{strokeWidth:3});
  text(`https://marklearndata.com/courses/#${slug}`,CS.margin,3428,44,'start');
  text('marklearndata.com',W-CS.margin,3428,44,'end',VIOLET);
  // columns
  const full=W-2*CS.margin,colW=(full-CS.gap)/2,sum=a=>a.reduce((x,y)=>x+y,0);
  const wide=boxes[boxes.length-1].wide?boxes[boxes.length-1]:null,cols=wide?boxes.slice(0,-1):boxes;
  const end=wide?CS.bottom-csNatural(wide)-CS.gap:CS.bottom;
  const need=bs=>sum(bs.map(csNatural))+(bs.length-1)*CS.gap;
  let cut=1;for(let i=2;i<cols.length;i++)if(Math.max(need(cols.slice(0,i)),need(cols.slice(i)))<Math.max(need(cols.slice(0,cut)),need(cols.slice(cut))))cut=i;
  [cols.slice(0,cut),cols.slice(cut)].forEach((bs,k)=>{
    const spare=end-CS.top-need(bs);
    if(spare<0)throw Error(`${k?'right':'left'} column is ${-spare}px too tall: cut about ${Math.ceil(-spare/CS.codeLh)} lines`);
    const extra=spare/sum(bs.map(b=>b.items.length));let y=CS.top;
    bs.forEach((b,i)=>{y+=csBox(b,(k?cut:0)+i+1,CS.margin+k*(colW+CS.gap),y,colW,extra)+CS.gap;});});
  if(wide)csBox(wide,boxes.length,CS.margin,end+CS.gap,full);
  // widths are only right once the handwriting font is loaded
  document.fonts.load('40px hand').then(()=>{
    const tw=t.getComputedTextLength();
    mark.remove();svg.prepend(highlight(CS.margin,72,tw+80,165));
    c.setAttribute('x',CS.margin+tw+125);csFit.push([c,W-CS.margin]);
    const long=csFit.filter(([e,right])=>e.getBBox().x+e.getBBox().width>right).map(([e])=>e.textContent);
    if(long.length)setTimeout(()=>{throw Error('too wide: '+long.join(' || '));});});
};
