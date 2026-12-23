// size: 1500x2000
// out: comics/terraform/images/4-02-names-or-contents.png
// kit: tools/comic-kit.js
// Reader gets: a policy says which action is allowed on which thing, and listing a bucket is a different right from reading its files.
const mk=(t,sub,ring)=>document.fonts.load('40px hand').then(()=>{const i=t.textContent.indexOf(sub),a=t.getExtentOfChar(i),b=t.getExtentOfChar(i+sub.length-1),
  s=+t.getAttribute('font-size'),y=+t.getAttribute('y'),w=b.x+b.width-a.x;
  if(ring)ell(a.x+w/2,y-s*0.3,w+44,s*1.4,{stroke:BLUE,strokeWidth:3.6});else svg.insertBefore(highlight(a.x-8,y-s*0.95,w+16,s*1.3),svg.firstChild);});
const code=(arr,x,y,s,lh,eq)=>arr.map((l,i)=>{const yy=y+i*lh;if(!Array.isArray(l))return text(l,x,yy,s,'start');
  const n=text(l[0],x,yy,s,'start');text('=',x+eq,yy,s,'start');const v=text(l[1],x+eq+s*0.9,yy,s,'start');return [n,v];});
const pail=(x,y,w,h)=>{const e=w*0.16;ell(x+w/2,y,w,e,{strokeWidth:3});line(x,y,x+w*0.13,y+h,{strokeWidth:3});line(x+w,y,x+w*0.87,y+h,{strokeWidth:3});
  curve([[x+w*0.13,y+h],[x+w*0.5,y+h+e*0.5],[x+w*0.87,y+h]],{strokeWidth:3});};
cCaption('the analysts want to read the reports. two rights, on two different things.',110,{size:60,maxW:1200});
pail(70,340,480,440);
text('homestay-lake-prod',310,860,42);
text('gold/daily.csv',310,480,42);text('silver/a.csv',310,590,42);text('bronze/a.csv',310,700,42);
const card=(y,a,b,c)=>{rect(630,y,830,210);text(a,1040,y+62,48);const t=text(b,1040,y+120,38);text(c,1040,y+180,42,'middle',GREY);return t;};
card(290,'s3:ListBucket','arn:aws:s3:::homestay-lake-prod','see all the names');
const g=card(560,'s3:GetObject','arn:aws:s3:::homestay-lake-prod/gold/*','read these files');
line(640,390,556,350,{strokeWidth:3});
line(640,650,455,475,{strokeWidth:3});
let y=frame(70,890,1360,525,'editor','main.tf');
const c=code(['statement {',['  actions','["s3:ListBucket"]'],['  resources','["arn:aws:s3:::homestay-lake-prod"]'],'}','',
  'statement {',['  actions','["s3:GetObject"]'],['  resources','["arn:aws:s3:::homestay-lake-prod/gold/*"]'],'}'],110,y+48,38,48,250);
mk(c[7][1],'/gold/*');
text('arn = the full name of a thing in aws',750,1468,40,'middle',GREY);
const gy=1880,s=0.45,head=gy-790*s;
person(110,gy,{s,mood:'happy',look:1});
person(1390,gy,{s,pose:'point',mood:'happy',look:-1,to:[1300,1600]});
cBubble('can i open the raw files too?',480,1640,{to:[165,head+20],size:42,maxW:420});
cBubble('you see their names. you read only gold.',1005,1650,{to:[1335,head+30],size:42,maxW:380});
cLabel('bao',140,1815);cLabel('an',1360,1815,{side:'left'});
signature();
