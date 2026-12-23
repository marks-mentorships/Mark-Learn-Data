// size: 1500x2000
// out: comics/terraform/images/5-01-can-we-make-a-second-one.png
// kit: tools/comic-kit.js
// Reader gets: with everything written down, a second copy is the same code with another value and its own state.
const mk=(t,sub,ring)=>document.fonts.load('40px hand').then(()=>{const i=t.textContent.indexOf(sub),a=t.getExtentOfChar(i),b=t.getExtentOfChar(i+sub.length-1),
  s=+t.getAttribute('font-size'),y=+t.getAttribute('y'),w=b.x+b.width-a.x;
  if(ring)ell(a.x+w/2,y-s*0.3,w+44,s*1.4,{stroke:BLUE,strokeWidth:3.6});else svg.insertBefore(highlight(a.x-8,y-s*0.95,w+16,s*1.3),svg.firstChild);});
const code=(arr,x,y,s,lh,eq)=>arr.map((l,i)=>{const yy=y+i*lh;if(!Array.isArray(l))return text(l,x,yy,s,'start');
  const n=text(l[0],x,yy,s,'start');text('=',x+eq,yy,s,'start');const v=text(l[1],x+eq+s*0.9,yy,s,'start');return [n,v];});
const pail=(x,y,w,h)=>{const e=w*0.16;ell(x+w/2,y,w,e,{strokeWidth:3});line(x,y,x+w*0.13,y+h,{strokeWidth:3});line(x+w,y,x+w*0.87,y+h,{strokeWidth:3});
  curve([[x+w*0.13,y+h],[x+w*0.5,y+h+e*0.5],[x+w*0.87,y+h]],{strokeWidth:3});};
cCaption('epilogue: linh asks the same question again',100,{size:60,maxW:1400});
rect(280,150,940,265,{strokeWidth:4});text('modules/lake',750,215,50);
const tag=(x,y,w,s)=>{rect(x,y,w,70,{strokeWidth:2.2});text(s,x+w/2,y+48,38);};
tag(310,245,220,'bucket');tag(550,245,260,'versioning');tag(830,245,360,'no public access');
tag(330,328,190,'3 files');tag(540,328,160,'policy');tag(720,328,140,'role');tag(880,328,290,'attachment');
const side=(x,env,dir)=>{rect(x,540,230,90);line(x+10,540,x+10,522);line(x+10,522,x+110,522);line(x+110,522,x+125,540);text(env+'/',x+115,602,48);
  rect(x+270,530,145,110);line(x+295,530,x+295,640,{strokeWidth:2});text('state',x+354,595,38);
  arrow([[x+60,515],[x+60+dir*50,460],[x+60+dir*(dir>0?200:30),420]]);};
side(150,'dev',1);side(950,'prod',-1);
[[150,'homestay-final-dev'],[950,'homestay-final-prod']].forEach(([x,n])=>{arrow([[x+115,640],[x+160,655],[x+200,685]]);pail(x+80,705,240,115);text(n,x+200,880,42);});
let y=frame(70,905,1360,445,'terminal','prod');
const t=code(['$ terraform apply','...','Apply complete! Resources: 9 added, 0 changed, 0 destroyed.','','Outputs:','',
 'bucket_name = "homestay-final-prod"','role_arn = "arn:aws:iam::000000000000:role/homestay-final-prod"'],110,y+44,38,44);
mk(t[2],'9 added');
cCaption('this run is on localstack: 000000000000 is its account number. on a real account: first a budget alert, and no keys in the code.',1395,{size:38,maxW:1300,color:GREY});
const gy=1835,s=0.4,head=gy-790*s;
person(90,gy,{s,mood:'happy',look:1});
person(1410,gy,{s,pose:'wave',mood:'happy',look:-1});
person(750,1945,{s:0.2,mood:'happy'});
cBubble('who made this? can we make a second one?',345,1715,{to:[120,head+25],size:38,maxW:310});
cBubble('it is all in this folder. the second one is there.',1140,1730,{to:[1366,head+12],size:38,maxW:300});
cBubble('so much better than my way.',750,1575,{to:[750,1785],size:38,maxW:310,think:true});
text('linh',90,1900,40);text('an',1410,1890,40);cLabel('bao',785,1890,{size:40});
signature();
