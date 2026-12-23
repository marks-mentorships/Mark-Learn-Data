// size: 1500x2000
// out: comics/terraform/images/5-02-the-end.png
// kit: tools/comic-kit.js
// Reader gets: the story is over, and the free course is where you type these commands yourself.
const mk=(t,sub,ring)=>document.fonts.load('40px hand').then(()=>{const i=t.textContent.indexOf(sub),a=t.getExtentOfChar(i),b=t.getExtentOfChar(i+sub.length-1),
  s=+t.getAttribute('font-size'),y=+t.getAttribute('y'),w=b.x+b.width-a.x;
  if(ring)ell(a.x+w/2,y-s*0.3,w+44,s*1.4,{stroke:BLUE,strokeWidth:3.6});else svg.insertBefore(highlight(a.x-8,y-s*0.95,w+16,s*1.3),svg.firstChild);});
const code=(arr,x,y,s,lh,eq)=>arr.map((l,i)=>{const yy=y+i*lh;if(!Array.isArray(l))return text(l,x,yy,s,'start');
  const n=text(l[0],x,yy,s,'start');text('=',x+eq,yy,s,'start');const v=text(l[1],x+eq+s*0.9,yy,s,'start');return [n,v];});
text('the end',W/2,230,130);
text('reading is a start. now run your own plan.',W/2,370,56);
let y=frame(300,460,900,350,'terminal','lake');
lines(['$ terraform init','$ terraform plan','$ terraform apply'],360,y+80,50,80);
text('the course: learn terraform',W/2,920,50);
const u=text('marklearndata.com/courses/#terraform',W/2,1000,50);
mk(u,'marklearndata.com/courses/#terraform');
text('10 stages, on your own computer. no cloud account and no bill.',W/2,1090,44,'middle',GREY);
const gy=1780,s=0.5;
['linh','tuan','an','hoa','bao'].forEach((n,i)=>{const x=180+i*285;person(x,gy,{s,mood:'happy',pose:n==='an'?'wave':'rest'});text(n,x,gy+85,48);});
signature();
