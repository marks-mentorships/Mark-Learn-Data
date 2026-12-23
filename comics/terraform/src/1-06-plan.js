// size: 1500x2000
// out: comics/terraform/images/1-06-plan.png
// kit: tools/comic-kit.js
// Reader gets: terraform plan compares the code with what exists and lists the differences, and it changes nothing.
cCaption('plan shows what would happen. nothing happens yet.',150);
const y=frame(180,340,930,740,'terminal','first_file');
highlight(203,y+564,800,52);
const t=(s,dy,x=215)=>text(s,x,y+dy,38,'start');
t('$ terraform plan',60);t('...',106);t('  # local_file.readme will be created',152);
t('  + resource "local_file" "readme" {',198);t('      + content',244);t('=',244,500);t('<<-EOT',244,535);t('            Homestay data lake',290);t('        EOT',336);t('...',382);
t('      + filename',428);t('=',428,500);t('"lake/README.md"',428,535);
t('      + id',474);t('=',474,500);t('(known after apply)',474,535);
t('    }',520);t('Plan: 1 to add, 0 to change, 0 to destroy.',602);
text('create',20,y+150,40,'start');arrow([[110,y+165],[160,y+200],[232,y+188]]);
['does not','exist yet'].forEach((s,i)=>text(s,1300,y+430+i*46,40));arrow([[1205,y+440],[1060,y+450],[915,y+462]]);
['read this','line first'].forEach((s,i)=>text(s,1300,y+580+i*46,40));arrow([[1205,y+590],[1120,y+595],[1015,y+590]]);
const g={stroke:'#999',strokeWidth:3,strokeLineDash:[18,14]};
rect(1190,450,220,150,g);line(1190,450,1205,420,g);line(1205,420,1280,420,g);line(1280,420,1295,450,g);
text('lake',1300,540,46,'middle',GREY);
['still nothing','here'].forEach((s,i)=>text(s,1300,660+i*46,40,'middle',GREY));
const gy=1870,s=0.6,head=gy-790*s;
person(330,gy,{s,pose:'think',mood:'happy',look:1});
cBubble('i can run this as often as i like.',880,1350,{to:[375,head],size:50,maxW:440});
cLabel('an',290,1720,{side:'left'});
signature();
