// size: 1500x2000
// out: comics/terraform/images/4-05-one-state-one-lock.png
// kit: tools/comic-kit.js
// Reader gets: a team keeps the state in one shared bucket, and a lock file stops two people from changing it at once.
const mk=(t,sub,ring)=>document.fonts.load('40px hand').then(()=>{const i=t.textContent.indexOf(sub),a=t.getExtentOfChar(i),b=t.getExtentOfChar(i+sub.length-1),
  s=+t.getAttribute('font-size'),y=+t.getAttribute('y'),w=b.x+b.width-a.x;
  if(ring)ell(a.x+w/2,y-s*0.3,w+44,s*1.4,{stroke:BLUE,strokeWidth:3.6});else svg.insertBefore(highlight(a.x-8,y-s*0.95,w+16,s*1.3),svg.firstChild);});
const code=(arr,x,y,s,lh,eq)=>arr.map((l,i)=>{const yy=y+i*lh;if(!Array.isArray(l))return text(l,x,yy,s,'start');
  const n=text(l[0],x,yy,s,'start');text('=',x+eq,yy,s,'start');const v=text(l[1],x+eq+s*0.9,yy,s,'start');return [n,v];});
const pail=(x,y,w,h)=>{const e=w*0.16;ell(x+w/2,y,w,e,{strokeWidth:3});line(x,y,x+w*0.13,y+h,{strokeWidth:3});line(x+w,y,x+w*0.87,y+h,{strokeWidth:3});
  curve([[x+w*0.13,y+h],[x+w*0.5,y+h+e*0.5],[x+w*0.87,y+h]],{strokeWidth:3});};
cCaption('two laptops, two sets of notes? no. one state, in a bucket, with a lock.',100,{size:60,maxW:1200});
let y=frame(250,230,1000,430,'editor','main.tf');
code(['terraform {','  backend "s3" {',['    bucket','"homestay-tfstate"'],['    key','"lake/terraform.tfstate"'],['    region','"us-east-1"'],['    use_lockfile','true'],'  }','}'],290,y+44,38,43,330);
text('homestay-tfstate',750,806,44);
pail(280,785,940,210);
text('lake/terraform.tfstate',750,895,40);
text('lake/terraform.tfstate.tflock',710,975,38);
ell(710,962,680,96,{stroke:BLUE,strokeWidth:3.6});
curve([[1052,960],[1054,930],[1070,920],[1086,930],[1088,960]],{strokeWidth:3});rect(1045,958,50,38,{strokeWidth:2.6,fill:'#fff',fillStyle:'solid'});
text('tuan\u2019s laptop',60,1112,42,'start',GREY);
rect(50,1135,880,285);line(20,1440,960,1440,{strokeWidth:4});
const t=code(['$ terraform plan','Error: Error acquiring the state lock','...','  Operation: OperationTypeApply','  Who:       an@an-laptop'],80,1190,38,52);
mk(t[4],'an@an-laptop');
text('an\u2019s laptop',1010,1112,42,'start',GREY);
rect(1010,1135,430,170);text('Enter a value:',1225,1235,42);line(980,1325,1470,1325,{strokeWidth:4});
text('moving in: terraform init asks to copy the old state. answer yes.',750,1492,38,'middle',GREY);
text('make this bucket first, private, with versioning.',750,1540,38,'middle',GREY);
const gy=1865,s=0.4,head=gy-790*s;
person(100,gy,{s,mood:'unsure',look:1});
person(1390,gy,{s,mood:'happy',look:-1});
// noodles
ell(1280,1800,100,34,{strokeWidth:2.8});curve([[1230,1800],[1250,1840],[1280,1847],[1310,1840],[1330,1800]],{strokeWidth:2.8});
[1255,1280,1305].forEach(x=>curve([[x,1775],[x+10,1755],[x-6,1735],[x+6,1715]],{strokeWidth:2}));
cBubble('it says who. an, are you still in there?',480,1716,{to:[150,head+25],size:40,maxW:380});
cBubble('sorry! i left an apply waiting.',980,1690,{to:[1340,head+25],size:40,maxW:340});
text('tuan',100,1925,40);text('an',1390,1905,40);
signature();
