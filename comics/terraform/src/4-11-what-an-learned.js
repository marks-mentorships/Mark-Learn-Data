// size: 1500x2000
// out: comics/terraform/images/4-11-what-an-learned.png
// kit: tools/comic-kit.js
// Reader gets: the five ideas of chapter 4 in one place.
const mk=(t,sub,ring)=>document.fonts.load('40px hand').then(()=>{const i=t.textContent.indexOf(sub),a=t.getExtentOfChar(i),b=t.getExtentOfChar(i+sub.length-1),
  s=+t.getAttribute('font-size'),y=+t.getAttribute('y'),w=b.x+b.width-a.x;
  if(ring)ell(a.x+w/2,y-s*0.3,w+44,s*1.4,{stroke:BLUE,strokeWidth:3.6});else svg.insertBefore(highlight(a.x-8,y-s*0.95,w+16,s*1.3),svg.firstChild);});
const code=(arr,x,y,s,lh,eq)=>arr.map((l,i)=>{const yy=y+i*lh;if(!Array.isArray(l))return text(l,x,yy,s,'start');
  const n=text(l[0],x,yy,s,'start');text('=',x+eq,yy,s,'start');const v=text(l[1],x+eq+s*0.9,yy,s,'start');return [n,v];});
text('chapter 4',W/2,170,44,'middle',GREY);
text('what an learned',W/2,280,90);
const items=['give each job only the rights it needs','one shared state, with a lock','import what already exists','drift: put it back, or put it in the code','apply the plan that was reviewed'];
const t=items.map((s,i)=>{const y=470+i*150;ell(118,y-16,14,14,{fill:INK,fillStyle:'solid',strokeWidth:1});return text(s,160,y,50,'start');});
mk(t[0],'only the rights it needs');
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('i think i can answer linh now.',870,1370,{to:[350,head],size:48,maxW:460,think:true});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
