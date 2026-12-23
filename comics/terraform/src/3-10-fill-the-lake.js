// size: 1500x2000
// out: comics/terraform/images/3-10-fill-the-lake.png
// kit: tools/comic-kit.js
// Reader gets: fileset finds the files, for_each uploads each one, and etag lets Terraform notice when a file changes.
const codeRows=(rows,x,y,size,lh,eq)=>rows.forEach((r,i)=>{const b=y+i*lh;if(Array.isArray(r)){text(r[0],x,b,size,'start');text('=',x+eq,b,size,'start');text(r[1],x+eq+size*0.9,b,size,'start');}else text(r,x,b,size,'start');});
const pail=(cx,y,w,h)=>{ell(cx,y,w,w*0.2);line(cx-w/2,y,cx-w*0.36,y+h);line(cx+w/2,y,cx+w*0.36,y+h);curve([[cx-w*0.36,y+h],[cx,y+h+w*0.09],[cx+w*0.36,y+h]]);};

cCaption('three files, one block. and terraform notices when one of them changes.',125,{size:60,maxW:1300});
rect(60,295,560,340);line(60,295,75,260);line(75,260,230,260);line(230,260,250,295);text('data/',150,350,44);
['bookings_2020-01.csv','bookings_2020-02.csv','bookings_2020-03.csv'].forEach((s,i)=>text(s,110,420+i*60,40,'start'));
text('notes.txt',110,600,40,'start',GREY);text('stays behind',580,600,38,'end',GREY);
arrow([[640,445],[760,415],[880,445]],{stroke:BLUE,strokeWidth:5});
pail(1150,325,500,270);text('homestay-lake-dev',1150,440,42);text('bronze/bookings/',1150,525,42);
frame(50,655,1010,455,'editor','main.tf');
highlight(100,1009,700,44);
codeRows(['resource "aws_s3_object" "bookings" {'],75,765,38,46);
codeRows([['for_each','fileset("data", "*.csv")']],111,811,38,46,188);
codeRows([['bucket','aws_s3_bucket.lake.id'],['key','"bronze/bookings/${each.value}"'],['source','"data/${each.value}"'],['etag','filemd5("data/${each.value}")']],111,903,38,46,135);
codeRows(['}'],75,1087,38,46);
text('only these',1100,815,40,'start',GREY);arrow([[1090,802],[900,790],[760,802]],{stroke:GREY,strokeWidth:2.4});
['a fingerprint','of the content'].forEach((s,i)=>text(s,1100,1055+i*46,40,'start',GREY));arrow([[1090,1055],[950,1040],[815,1032]],{stroke:GREY,strokeWidth:2.4});
rect(330,1125,840,70,{strokeWidth:2.4});text('301,5,2,2020-03-31 23:00:00,1,26.00',750,1174,40);
text('new line',300,1174,38,'end',GREY);
frame(30,1210,1440,225,'terminal','upload_the_data');
lines(['  # aws_s3_object.bookings["bookings_2020-03.csv"] will be updated in-place','...','Plan: 0 to add, 1 to change, 0 to destroy.'],50,1326,38,42);
const gy=1850,s=0.5,head=gy-790*s;
person(120,gy+15,{s,mood:'happy',look:1});
person(1380,gy,{s,mood:'neutral',look:-1});
cBubble('user 5 booked listing 2 again. row 301.',620,1590,{to:[150,head+30],size:44,maxW:520});
cBubble('daily data is a job for a pipeline, not terraform.',800,1835,{to:[1335,head+25],size:44,maxW:600});
text('an',120,1920,40);text('tuan',1380,1895,40);
signature();
