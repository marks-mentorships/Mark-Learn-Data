// size: 1500x2000
// out: comics/terraform/images/1-08-replace.png
// kit: tools/comic-kit.js
// Reader gets: some changes cannot be made in place, so Terraform destroys the old thing and creates a new one, shown as -/+.
cCaption('an adds one line of text. terraform wants to replace the whole file.',150);
const y=frame(90,330,1100,590,'terminal','first_file');
highlight(592,y+205,415,48);
const t=(s,dy)=>text(s,125,y+dy,38,'start');
t('$ terraform plan',52);t('...',96);t('  # local_file.readme must be replaced',140);
t('-/+ resource "local_file" "readme" {',192);t('      ~ content   = <<-EOT # forces replacement',240);
t('            Homestay data lake',284);t('          + Owner: An',328);t('        EOT',372);t('...',416);
t('Plan: 1 to add, 0 to change, 1 to destroy.',484);
[['+','create'],['~','change it, it stays'],['-','destroy'],['-/+','destroy, then create a new one']].forEach(([a,b],i)=>{
  text(a,390,1010+i*80+(a==='~'?14:0),62);text(b,500,1010+i*80,46,'start');});
arrow([[335,1235],[140,1180],[45,900],[45,640],[118,y+180]],{stroke:BLUE,strokeWidth:5});
text('a replacement counts twice: 1 to add, 1 to destroy',W/2,1345,40,'middle',GREY);
const gy=1870,s=0.55,head=gy-790*s;
person(150,gy,{s,mood:'unsure',look:1});person(1350,gy,{s,mood:'neutral',look:-1});
cBubble('destroy? i only added my name.',530,1490,{to:[200,head+30],size:46,maxW:370});
cBubble('for a text file, no harm. for a database, stop.',860,1750,{to:[1300,head+80],size:46,maxW:400});
cLabel('an',195,1760);cLabel('tuan',1305,1760,{side:'left'});
signature();
