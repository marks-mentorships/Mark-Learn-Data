// size: 1500x2000
// out: comics/terraform/images/3-09-a-safe-bucket.png
// kit: tools/comic-kit.js
// Reader gets: a bucket’s settings are resources of their own: versioning keeps old copies, and four switches keep the public out.
const codeRows=(rows,x,y,size,lh,eq)=>rows.forEach((r,i)=>{const b=y+i*lh;if(Array.isArray(r)){text(r[0],x,b,size,'start');text('=',x+eq,b,size,'start');text(r[1],x+eq+size*0.9,b,size,'start');}else text(r,x,b,size,'start');});
const pail=(cx,y,w,h)=>{ell(cx,y,w,w*0.2);line(cx-w/2,y,cx-w*0.36,y+h);line(cx+w/2,y,cx+w*0.36,y+h);curve([[cx-w*0.36,y+h],[cx,y+h+w*0.09],[cx+w*0.36,y+h]]);};

cCaption('a bucket is easy. a safe bucket needs two more blocks.',140,{size:62,maxW:1100});
pail(360,390,620,500);
text('homestay-lake-dev',360,510,44);
rect(160,560,420,110,{stroke:GREY,strokeWidth:2.4,strokeLineDash:[10,8]});
rect(120,605,420,110,{fill:'#fff',fillStyle:'solid'});text('bookings_2020-03.csv',330,672,38);
['versioning: an overwritten','file can come back'].forEach((s,i)=>text(s,360,775+i*46,38,'middle',GREY));
rect(760,330,690,520);text('public access block',1105,400,48);
['block_public_acls','block_public_policy','ignore_public_acls','restrict_public_buckets'].forEach((n,i)=>{const y=490+i*95;
  text(n,790,y,40,'start');rect(1280,y-42,140,58,{strokeWidth:3});ell(1388,y-13,44,44,{fill:INK,fillStyle:'solid'});text('on',1315,y-1,36);});
line(720,620,760,620,{strokeWidth:3,strokeLineDash:[12,10]});line(630,590,720,620,{strokeWidth:3,strokeLineDash:[12,10]});
line(300,905,300,1055,{strokeWidth:3,strokeLineDash:[12,10]});
text('bucket = aws_s3_bucket.lake.id',330,1012,38,'start');
line(1000,850,900,975,{strokeWidth:3,strokeLineDash:[12,10]});
frame(60,1055,1100,430,'editor','main.tf');
highlight(166,1326,330,50);
codeRows(['resource "aws_s3_bucket_versioning" "lake" {'],90,1170,40,48);
codeRows([['bucket','aws_s3_bucket.lake.id']],126,1218,40,48,150);
codeRows(['','  versioning_configuration {'],90,1266,40,48);
codeRows([['status','"Enabled"']],165,1362,40,48,140);
codeRows(['  }','}'],90,1410,40,48);
const gy=1900,s=0.48,head=gy-790*s;
person(1310,gy-60,{s,pose:'point',to:[1420,1380],mood:'happy',look:-1});
cBubble('aws sets the switches on for new buckets. i still write them down.',620,1700,{to:[1245,head-30],size:46,maxW:640});
text('an',1310,1895,44);
signature();
