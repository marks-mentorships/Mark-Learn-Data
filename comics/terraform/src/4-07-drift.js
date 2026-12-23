// size: 1500x2000
// out: comics/terraform/images/4-07-drift.png
// kit: tools/comic-kit.js
// Reader gets: drift is a change made outside Terraform; one plan shows what changed, the other shows how apply puts it back.
const mk=(t,sub,ring)=>document.fonts.load('40px hand').then(()=>{const i=t.textContent.indexOf(sub),a=t.getExtentOfChar(i),b=t.getExtentOfChar(i+sub.length-1),
  s=+t.getAttribute('font-size'),y=+t.getAttribute('y'),w=b.x+b.width-a.x;
  if(ring)ell(a.x+w/2,y-s*0.3,w+22,s*1.4,{stroke:BLUE,strokeWidth:3.6});else svg.insertBefore(highlight(a.x-8,y-s*0.95,w+16,s*1.3),svg.firstChild);});
const code=(arr,x,y,s,lh,eq)=>arr.map((l,i)=>{const yy=y+i*lh;if(!Array.isArray(l))return text(l,x,yy,s,'start');
  const n=text(l[0],x,yy,s,'start');text('=',x+eq,yy,s,'start');const v=text(l[1],x+eq+s*0.9,yy,s,'start');return [n,v];});
const pail=(x,y,w,h)=>{const e=w*0.16;ell(x+w/2,y,w,e,{strokeWidth:3});line(x,y,x+w*0.13,y+h,{strokeWidth:3});line(x+w,y,x+w*0.87,y+h,{strokeWidth:3});
  curve([[x+w*0.13,y+h],[x+w*0.5,y+h+e*0.5],[x+w*0.87,y+h]],{strokeWidth:3});};
cCaption('a contractor changed production by hand. terraform compares, and sees it.',100,{size:60,maxW:1200});
pail(100,270,230,170);
text('homestay-lake-prod',215,500,40);
rect(440,270,560,170);text('owner = An',720,335,42);line(605,322,835,322,{strokeWidth:4});text('owner = contractor-7',720,405,42);
text('versioning',1230,310,42);
rect(1140,345,180,80);ell(1180,385,56,56,{fill:INK,fillStyle:'solid'});text('off',1262,400,40);
text('what changed outside: left is before, right is now',80,570,40,'start',GREY);
let y=frame(70,595,1360,350,'terminal','lake');
const a=code(['$ terraform plan -refresh-only','...','          ~ "owner" = "An" -> "contractor-7"','...','          ~ status = "Enabled" -> "Suspended"'],110,y+48,40,50);
mk(a[2],'"An" -> "contractor-7"');
text('what apply will do: left is now, right is the code',80,1000,40,'start',GREY);
y=frame(70,1025,1360,508,'terminal','lake');
const b=code(['$ terraform plan','...','          ~ "owner" = "contractor-7" -> "An"','...','          ~ status = "Suspended" -> "Enabled"','...','Plan: 0 to add, 2 to change, 0 to destroy.'],110,y+46,38,42);
mk(b[2],'->',true);
text('$ terraform apply',110,1450,38,'start');
text('Apply complete! Resources: 0 added, 2 changed, 0 destroyed.',110,1500,38,'start');
const gy=1890,s=0.42,head=gy-790*s;
person(110,gy,{s,mood:'unsure',look:1});
person(1390,gy,{s,pose:'point',mood:'happy',look:-1,to:[1310,1640]});
cBubble('versioning is off. in production.',470,1700,{to:[165,head+20],size:44,maxW:340});
cBubble('the code is right, so i apply. it goes back.',1000,1725,{to:[1335,head+30],size:44,maxW:360});
cLabel('tuan',135,1835,{size:40});cLabel('an',1365,1835,{side:'left',size:40});
signature();
