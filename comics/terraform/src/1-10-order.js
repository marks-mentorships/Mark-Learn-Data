// size: 1500x2000
// out: comics/terraform/images/1-10-order.png
// kit: tools/comic-kit.js
// Reader gets: when one resource uses a value of another, Terraform builds the other one first, and destroys in reverse.
const paper=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3});};

cCaption('one thing uses another. that tells terraform the order.',140);
frame(30,330,1020,760,'editor','main.tf');
highlight(318,557,478,48);
const t=(s,x,y)=>text(s,x,y,38,'start');
t('resource "local_file" "manifest" {',55,455);t('filename = "lake/manifest.json"',90,501);t('content = jsonencode({',90,547);
t('file',125,593);t('=',265,593);t('local_file.bookings.filename',325,593);
t('sha256',125,639);t('=',265,639);t('local_file.bookings.content_sha256',325,639);
t('})',90,685);t('}',55,731);
t('resource "local_file" "bookings" {',55,840);t('filename',90,886);t('=',260,886);t('"lake/bookings.csv"',300,886);
t('content',90,932);t('=',260,932);t('"id,user_id,listing_id,created_at\\n',300,932);t('44,5,2,2020-01-04\\n"',320,978);t('}',55,1024);
arrow([[805,583],[985,625],[1010,720],[940,815],[730,828]],{stroke:BLUE,strokeWidth:5});
text('a reference:',745,715,40);text('no quotes',745,760,40);
const strip=(y,title,a,b)=>{text(title,1270,y,40);rect(1085,y+25,380,190,{strokeWidth:2.4});
  [a,b].forEach((s,i)=>text((i+1)+'  '+s,1120,y+95+i*75,42,'start'));};
strip(375,'apply','bookings.csv','manifest.json');strip(680,'terraform destroy','manifest.json','bookings.csv');
['There is no undo.',"Only 'yes' will be",'accepted to confirm.'].forEach((s,i)=>text(s,1270,950+i*48,38));
text('a manifest = a list of what was delivered, with a fingerprint',W/2,1225,40,'middle',GREY);
const gy=1870,s=0.65,head=gy-790*s;
person(250,gy,{s,mood:'happy',look:1});
cBubble('manifest is written first, but built second.',860,1430,{to:[285,head+20],size:50,maxW:480});
cLabel('an',295,1720);
signature();
