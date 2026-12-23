// size: 1500x2000
// out: comics/terraform/images/1-09-read-tuans-plan.png
// kit: tools/comic-kit.js
// Reader gets: reading a plan means finding every line that destroys or replaces, and asking what is inside that thing.
const paper=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3});};

cCaption('tuan wants to rename a bucket, and asks an to read the plan first.',140);
paper(30,300,1440,860);text('plan.txt',W/2,365,46);line(30,390,1470,390,{strokeWidth:2});
highlight(495,414,325,48);
const t=(s,y)=>text(s,60,y,38,'start');
t('  # aws_s3_bucket.lake must be replaced',450);t('-/+ resource "aws_s3_bucket" "lake" {',496);
t('      ~ bucket = "homestay-lake" -> "homestay-data-lake"',542);t('          # forces replacement',588);t('...',628);
t('  # aws_s3_bucket.logs will be updated in-place',700);t('  ~ "team" = "ops" -> "data"',746);t('...',786);
t('  # aws_s3_bucket.reports will be created',858);t('...',898);
t('  # aws_s3_object.old_export will be destroyed',970);t('...',1010);
t('Plan: 2 to add, 1 to change, 2 to destroy.',1090);
const m=(a,y)=>a.forEach((s,i)=>text(s,1050,y+i*44,40,'start'));
m(['new, empty bucket.','the old one must go!'],450);m(['only a label. fine'],700);m(['new. fine'],858);m(['gone for good. sure?'],970);
ell(660,1077,290,70,{stroke:BLUE,strokeWidth:4.5});
text('a bucket cannot be renamed. a new name is a new bucket.',W/2,1220,40,'middle',GREY);
const gy=1880,s=0.55,head=gy-790*s;
person(170,gy,{s,pose:'think',mood:'neutral',look:1});person(1250,gy,{s,pose:'point',mood:'unsure',look:-1,to:[1465,1200]});
cBubble('this bucket is full of data. i would not say yes.',800,1440,{to:[1195,head+40],size:46,maxW:400});
cBubble('good. that is why i asked.',590,1760,{to:[240,head+100],size:46,maxW:380});
text('tuan',170,1950,44);cLabel('an',1295,1760);
signature();
