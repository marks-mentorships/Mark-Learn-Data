// size: 1500x2000
// out: comics/terraform/images/1-05-init.png
// kit: tools/comic-kit.js
// Reader gets: terraform init gets a folder ready by downloading its providers and writing down their exact versions.
const paper=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3});};

cCaption('first, once per folder: init. it fetches the plugins.',150);
frame(60,330,700,550,'editor','providers.tf');
const c=(s,x,y)=>text(s,x,y,38,'start');
c('terraform {',90,455);c('required_providers {',125,501);c('local = {',160,547);
c('source',195,593);c('=',345,593);c('"hashicorp/local"',385,593);
c('version',195,639);c('=',345,639);c('"2.9.1"',385,639);
c('}',160,685);c('}',125,731);c('}',90,777);
// plug with its tag
rect(940,400,150,110);line(970,400,970,340);line(1060,400,1060,340);curve([[1090,455],[1160,455],[1190,400]]);
rect(910,535,240,62,{strokeWidth:2});text('local 2.9.1',1030,578,40);
curve([[770,480],[850,455],[900,458]],{stroke:BLUE,strokeWidth:5,strokeLineDash:[4,16],roughness:0.5,disableMultiStroke:true});
arrow([[900,458],[932,455]],{stroke:BLUE,strokeWidth:5});
paper(960,660,440,110);text('.terraform.lock.hcl',1180,730,40);
ell(1180,660,34,34,{fill:INK,fillStyle:'solid'});line(1180,662,1200,690);
text('the exact versions.',1180,825,40);text('goes in git.',1180,872,40);
const y=frame(60,920,1200,545,'terminal','first_file');
highlight(118,y+17,285,48);
const t=(s,dy)=>text(s,95,y+dy,38,'start');
t('$ terraform init',52);t('...',92);t('- Installing hashicorp/local v2.9.1...',133);t('- Installed hashicorp/local v2.9.1 (signed by HashiCorp)',174);
t('Terraform has created a lock file .terraform.lock.hcl',232);t('...',272);t('Terraform has been successfully initialized!',313);
t('$ terraform validate',378);t('Success! The configuration is valid.',424);
text('validate finds mistakes. terraform fmt tidies the spaces.',W/2,1515,40,'middle',GREY);
const gy=1835,s=0.45;
person(130,gy,{s,mood:'neutral',look:1});person(1370,gy,{s,mood:'happy',look:-1});
cBubble('a provider is a plugin. this one knows files.',480,1735,{to:[170,1530],size:44,maxW:390});
cBubble('and later one for docker, and one for aws.',1020,1735,{to:[1330,1530],size:44,maxW:390});
text('tuan',130,1890,40);text('an',1370,1890,40);
signature();
