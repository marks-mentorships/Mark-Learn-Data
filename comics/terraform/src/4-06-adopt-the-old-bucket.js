// size: 1500x2000
// out: comics/terraform/images/4-06-adopt-the-old-bucket.png
// kit: tools/comic-kit.js
// Reader gets: an import block puts an existing thing under Terraform, and the code must describe it exactly before you apply.
const mk=(t,sub,ring)=>document.fonts.load('40px hand').then(()=>{const i=t.textContent.indexOf(sub),a=t.getExtentOfChar(i),b=t.getExtentOfChar(i+sub.length-1),
  s=+t.getAttribute('font-size'),y=+t.getAttribute('y'),w=b.x+b.width-a.x;
  if(ring)ell(a.x+w/2,y-s*0.3,w+44,s*1.4,{stroke:BLUE,strokeWidth:3.6});else svg.insertBefore(highlight(a.x-8,y-s*0.95,w+16,s*1.3),svg.firstChild);});
const code=(arr,x,y,s,lh,eq)=>arr.map((l,i)=>{const yy=y+i*lh;if(!Array.isArray(l))return text(l,x,yy,s,'start');
  const n=text(l[0],x,yy,s,'start');text('=',x+eq,yy,s,'start');const v=text(l[1],x+eq+s*0.9,yy,s,'start');return [n,v];});
const pail=(x,y,w,h)=>{const e=w*0.16;ell(x+w/2,y,w,e,{strokeWidth:3});line(x,y,x+w*0.13,y+h,{strokeWidth:3});line(x+w,y,x+w*0.87,y+h,{strokeWidth:3});
  curve([[x+w*0.13,y+h],[x+w*0.5,y+h+e*0.5],[x+w*0.87,y+h]],{strokeWidth:3});};
cCaption('an opens the tags of the bucket from 2019. nobody ever looked. owner: Bao.',100,{size:60,maxW:1200});
pail(160,300,300,190);
text('homestay-legacy-exports',310,550,40);
const tag=(y,s)=>{rect(720,y,480,90);ell(755,y+45,20,20,{strokeWidth:2.4});text(s,975,y+60,44);};
tag(300,'team = data');tag(420,'owner = Bao');
line(465,340,720,345,{strokeWidth:2.4});line(455,370,720,465,{strokeWidth:2.4});
let y=frame(230,575,1040,620,'editor','main.tf');
code(['import {','  to = aws_s3_bucket.exports','  id = "homestay-legacy-exports"','}','',
 'resource "aws_s3_bucket" "exports" {','  bucket = "homestay-legacy-exports"','','  tags = {',['    team','"data"'],['    owner','"Bao"'],'  }','}'],270,y+42,38,41,190);
text('step 1: first plan',80,1245,42,'start');
text('Plan: 1 to import, 0 to add, 1 to change, 0 to destroy.',80,1295,40,'start');
text('it would delete the two tags. do not apply!',80,1343,40,'start',GREY);
text('step 2: tags added to the code',80,1410,42,'start');
const p=text('Plan: 1 to import, 0 to add, 0 to change, 0 to destroy.',80,1462,40,'start');mk(p,'0 to change');
curve([[1140,1445],[1160,1470],[1200,1415]],{strokeWidth:5});text('now apply',1320,1462,40);
text('a plan never mentions a thing that terraform does not know',750,1525,38,'middle',GREY);
const gy=1880,s=0.4,head=gy-790*s;
person(120,gy,{s,pose:'wave',mood:'unsure',look:1});
person(1390,gy,{s,mood:'happy',look:-1});
cBubble('that was me. i just clicked create.',480,1690,{to:[175,head+20],size:40,maxW:360});
cBubble('found you. now it is in the code.',1010,1700,{to:[1340,head+30],size:40,maxW:340});
text('bao',120,1945,40);cLabel('an',1365,1830,{side:'left',size:40});
signature();
