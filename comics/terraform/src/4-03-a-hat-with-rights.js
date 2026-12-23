// size: 1500x2000
// out: comics/terraform/images/4-03-a-hat-with-rights.png
// kit: tools/comic-kit.js
// Reader gets: a role is a hat with rights on it: the trust policy says who may wear it, the policy says what the wearer may do.
const mk=(t,sub,ring)=>document.fonts.load('40px hand').then(()=>{const i=t.textContent.indexOf(sub),a=t.getExtentOfChar(i),b=t.getExtentOfChar(i+sub.length-1),
  s=+t.getAttribute('font-size'),y=+t.getAttribute('y'),w=b.x+b.width-a.x;
  if(ring)ell(a.x+w/2,y-s*0.3,w+44,s*1.4,{stroke:BLUE,strokeWidth:3.6});else svg.insertBefore(highlight(a.x-8,y-s*0.95,w+16,s*1.3),svg.firstChild);});
const code=(arr,x,y,s,lh,eq)=>arr.map((l,i)=>{const yy=y+i*lh;if(!Array.isArray(l))return text(l,x,yy,s,'start');
  const n=text(l[0],x,yy,s,'start');text('=',x+eq,yy,s,'start');const v=text(l[1],x+eq+s*0.9,yy,s,'start');return [n,v];});
cCaption('a program needs rights too. it does not get a password. it gets a role.',110,{size:60,maxW:1200});
// the hat
ell(330,520,440,90,{strokeWidth:3.4,fill:'#fff',fillStyle:'solid'});
curve([[215,515],[225,330],[330,300],[435,330],[445,515]],{strokeWidth:3.4});
curve([[220,455],[330,480],[440,455]],{strokeWidth:3});
text('homestay-pipeline',330,620,42);
// door with the list
rect(680,290,500,370);ell(1140,500,24,24,{strokeWidth:2.6});
text('who may wear it:',910,390,44);text('glue.amazonaws.com',910,460,42);
text('trust policy',910,715,46,'middle',GREY);
rect(1230,400,210,130);text('a glue job',1335,478,38);
arrow([[1330,385],[1270,330],[1190,345]]);
// string and card
curve([[160,540],[110,640],[150,720],[140,790]],{strokeWidth:2.6});
const a=text('attachment',180,715,44,'start');mk(a,'attachment');
rect(70,790,560,160);text('s3:PutObject',350,850,44);text('on silver/*',350,912,44);
text('policy: homestay-pipeline-write',70,1005,40,'start',GREY);
let y=frame(70,1050,1360,330,'editor','main.tf');
code(['resource "aws_iam_role_policy_attachment" "pipeline" {',['  role','aws_iam_role.pipeline.name'],['  policy_arn','aws_iam_policy.write_silver.arn'],'}'],110,y+52,40,56,270);
text('glue = an aws service that runs data jobs',750,1425,40,'middle',GREY);
const gy=1880,s=0.5;
person(110,gy,{s,mood:'happy',look:1});
person(1390,gy,{s,mood:'neutral',look:-1});
cBubble('without the string, the hat can do nothing.',500,1650,{to:[165,1550],size:44,maxW:340});
cBubble('and only that job may put it on.',1010,1650,{to:[1335,1570],size:44,maxW:320});
cLabel('an',140,1810);cLabel('tuan',1360,1810,{side:'left'});
signature();
