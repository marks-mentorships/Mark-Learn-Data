// size: 1500x2000
// out: comics/terraform/images/4-04-the-star-is-too-much.png
// kit: tools/comic-kit.js
// Reader gets: least privilege means starting from nothing and adding only the rights a job needs.
const mk=(t,sub,ring)=>document.fonts.load('40px hand').then(()=>{const i=t.textContent.indexOf(sub),a=t.getExtentOfChar(i),b=t.getExtentOfChar(i+sub.length-1),
  s=+t.getAttribute('font-size'),y=+t.getAttribute('y'),w=b.x+b.width-a.x;
  if(ring)ell(a.x+w/2,y-s*0.3,w+44,s*1.4,{stroke:BLUE,strokeWidth:3.6});else svg.insertBefore(highlight(a.x-8,y-s*0.95,w+16,s*1.3),svg.firstChild);});
const code=(arr,x,y,s,lh,eq)=>arr.map((l,i)=>{const yy=y+i*lh;if(!Array.isArray(l))return text(l,x,yy,s,'start');
  const n=text(l[0],x,yy,s,'start');text('=',x+eq,yy,s,'start');const v=text(l[1],x+eq+s*0.9,yy,s,'start');return [n,v];});
cCaption('someone wrote a star, to make an error go away. it allows everything.',110,{size:60,maxW:1200});
text('before',80,300,52,'start');
let y=frame(70,330,640,330,'editor','main.tf');
const c=code(['statement {',['  actions','["s3:*"]'],['  resources','["*"]'],'}'],110,y+50,40,54,250);
mk(c[1][1],'["s3:*"]');
['read payroll','delete the lake','every bucket'].forEach((s,i)=>{const ty=790+i*110;text(s,395,ty,46,'start');
  arrow([[150,670],[190,ty-40],[368,ty-14]]);});
line(750,290,750,1160,{stroke:GREY,strokeWidth:1.8});
text('after',800,300,52,'start');
[['list the bucket','s3:ListBucket','on the bucket'],['read bronze','s3:GetObject','on bronze/*'],['write silver','s3:PutObject','on silver/*']].forEach(([a,b,c2],i)=>{const by=340+i*245;
  rect(800,by,620,215);text(a,1110,by+62,48);text(b,1110,by+128,42);text(c2,1110,by+185,42);});
text('three statements, one job',1110,1140,44,'middle',GREY);
cCaption('localstack stores this but does not enforce it. real aws does. so read it with care.',1240,{size:40,maxW:1100,color:GREY});
const gy=1880,s=0.5,head=gy-790*s;
person(110,gy,{s,mood:'unsure',look:1});
person(1390,gy,{s,mood:'happy',look:-1});
cBubble('with that, the loader could delete the whole lake.',475,1540,{to:[165,head+40],size:42,maxW:420});
cBubble('what does it need? three things. so, three rights.',1025,1540,{to:[1335,head+40],size:42,maxW:420});
cLabel('tuan',140,1815);cLabel('an',1360,1815,{side:'left'});
signature();
