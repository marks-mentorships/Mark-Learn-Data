// size: 1500x2000
// out: comics/terraform/images/1-07-apply.png
// kit: tools/comic-kit.js
// Reader gets: terraform apply shows the plan again, waits for the full word yes, and then builds.
const paper=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3});};

cCaption('apply shows the same plan, then waits for one word.',150);
const y=frame(30,330,1125,600,'terminal','first_file');
highlight(340,y+320,80,46);
const t=(s,dy)=>text(s,60,y+dy,38,'start');
t('$ terraform apply',48);t('...',88);t('Plan: 1 to add, 0 to change, 0 to destroy.',128);
t('Do you want to perform these actions?',188);t('  Terraform will perform the actions described above.',228);t("  Only 'yes' will be accepted to approve.",268);
t('  Enter a value: yes',355);
t('local_file.readme: Creating...',415);t('local_file.readme: Creation complete after 0s',455);
t('Apply complete! Resources: 1 added, 0 changed, 0 destroyed.',510);
// folder lake with the new file
rect(1185,520,285,400);line(1185,520,1200,485);line(1200,485,1280,485);line(1280,485,1295,520);
text('lake',1327,570,44);
paper(1200,610,255,270);text('README.md',1327,660,38);line(1220,680,1435,680,{strokeWidth:2});
text('Homestay',1327,750,38);text('data lake',1327,800,38);
arrow([[900,y+442],[1080,y+436],[1195,760]],{stroke:BLUE,strokeWidth:5});
const z=frame(30,970,1125,200,'terminal','first_file');
text('$ terraform plan',60,z+52,38,'start');text('No changes. Your infrastructure matches the configuration.',60,z+104,38,'start');
const gy=1870,s=0.6,head=gy-790*s;
person(180,gy,{s,pose:'wave',mood:'happy',look:1});person(1320,gy,{s,mood:'neutral',look:-1});
cBubble('type yes. not y. all three letters.',890,1350,{to:[1270,head+20],size:48,maxW:400});
cBubble('and a second plan has nothing left to do.',590,1650,{to:[240,head+50],size:46,maxW:400});
cLabel('an',225,1760);cLabel('tuan',1275,1760,{side:'left'});
signature();
