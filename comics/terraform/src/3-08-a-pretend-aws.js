// size: 1500x2000
// out: comics/terraform/images/3-08-a-pretend-aws.png
// kit: tools/comic-kit.js
// Reader gets: LocalStack answers like AWS on your own computer, so you can build a bucket with no account and no bill.
const codeRows=(rows,x,y,size,lh,eq)=>rows.forEach((r,i)=>{const b=y+i*lh;if(Array.isArray(r)){text(r[0],x,b,size,'start');text('=',x+eq,b,size,'start');text(r[1],x+eq+size*0.9,b,size,'start');}else text(r,x,b,size,'start');});
const pail=(cx,y,w,h)=>{ell(cx,y,w,w*0.2);line(cx-w/2,y,cx-w*0.36,y+h);line(cx+w/2,y,cx+w*0.36,y+h);curve([[cx-w*0.36,y+h],[cx,y+h+w*0.09],[cx+w*0.36,y+h]]);};

cCaption('now the cloud. but first a pretend one, on an\u2019s laptop.',130,{size:60,maxW:900,x:80,anchor:'start'});
curve([[1110,180],[1090,120],[1160,110],[1200,50],[1290,80],[1360,70],[1380,130],[1440,160],[1390,215],[1250,205],[1160,225],[1110,180]],{strokeWidth:3,roughness:1});
text('real aws',1260,160,42);
line(1260,225,1260,330,{strokeWidth:3,strokeLineDash:[12,12]});line(1235,252,1290,302,{strokeWidth:6});line(1290,252,1235,302,{strokeWidth:6});
rect(40,330,1420,500,{strokeWidth:5});line(10,845,1490,845,{strokeWidth:5});
rect(70,350,740,465,{strokeWidth:2.4});text('providers.tf',440,393,40,'middle',GREY);
highlight(252,651,405,46);
codeRows(['provider "aws" {'],95,445,38,40);
codeRows([['region','"us-east-1"'],['access_key','"test"'],['secret_key','"test"']],131,485,38,40,225);
codeRows(['  ...','  endpoints {'],95,605,38,40);
codeRows([['s3','"http://localhost:4566"']],167,685,38,40,60);
codeRows(['    ...','  }','}'],95,725,38,40);
arrow([[815,720],[870,640],[935,620]],{stroke:BLUE,strokeWidth:4});
rect(945,370,480,420);text('tf-localstack',1185,430,44);text('port 4566',1185,480,38,'middle',GREY);
pail(1185,540,300,170);text('homestay-lake-dev',1185,772,38);
frame(60,865,830,265,'editor','main.tf');
codeRows(['resource "aws_s3_bucket" "lake" {'],90,975,38,43);
codeRows([['bucket','"homestay-lake-dev"']],126,1018,38,43,140);
codeRows(['  ...','}'],90,1061,38,43);
['a bucket holds files.','each file has a key,','its full name.'].forEach((s,i)=>text(s,920,915+i*46,38,'start',GREY));
['stop localstack, and it','forgets everything. apply','puts the bucket back.'].forEach((s,i)=>text(s,920,1070+i*44,38,'start',GREY));
frame(60,1185,1380,265,'terminal','first_bucket');
lines(['Apply complete! Resources: 1 added, 0 changed, 0 destroyed.','','Outputs:','','bucket_arn = "arn:aws:s3:::homestay-lake-dev"'],100,1296,40,32);
const gy=1845,s=0.47,head=gy-790*s;
person(130,gy+20,{s,mood:'unsure',look:1});
person(1370,gy,{s,mood:'happy',look:-1});
cBubble('how much will this cost us?',540,1600,{to:[165,head+30],size:44,maxW:380});
cBubble('nothing. it never leaves my laptop.',820,1840,{to:[1325,head+25],size:44,maxW:460});
text('linh',130,1920,40);text('an',1370,1890,40);
signature();
