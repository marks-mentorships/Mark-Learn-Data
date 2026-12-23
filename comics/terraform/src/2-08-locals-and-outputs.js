// size: 1500x2000
// out: comics/terraform/images/2-08-locals-and-outputs.png
// kit: tools/comic-kit.js
// Reader gets: a local builds a value once for use inside the code, and an output hands a result to people and scripts.
cCaption('one name, built once, used everywhere. and one answer handed out.',100,{size:60,maxW:1200});
text('input',240,330,44,'middle',GREY);
rect(40,355,400,130); text('environment = "dev"',240,434,38);
arrow([[450,420],[510,415],[570,420]]);
rect(590,265,870,330); text('local: made once, used inside',1025,325,42); line(590,350,1460,350,{strokeWidth:2});
highlight(650,416,736,52);
lines(['locals {','  prefix = "homestay-${var.environment}"','}'],625,405,40,52);
arrow([[800,600],[720,640],[660,680]]); arrow([[1150,600],[1200,640],[1230,680]]);
const file=(x,s)=>{rect(x,690,620,110);text(s,x+310,758,38);};
file(60,'out/homestay-dev-report.csv'); file(840,'out/homestay-dev.log');
arrow([[430,805],[470,880],[570,930]]);
rect(590,860,870,300); text('output: what others may read',1025,920,42); line(590,945,1460,945,{strokeWidth:2});
lines(['output "report_file" {','  value = local_file.report.filename','}'],625,1000,40,52);
line(570,1160,1480,1160,{strokeWidth:8});
let y=frame(120,1200,1260,190,'terminal','variables');
lines(['$ terraform output -raw report_file','out/homestay-dev-report.csv'],160,y+48,40,52);
text('the block is locals. you read it with local.',750,1445,40,'middle',GREY);
const gy=1870,s=0.5,head=gy-790*s;
person(100,gy,{s,mood:'neutral',look:1});
person(1400,gy,{s,mood:'happy',look:-1});
cBubble('my script needs the file name.',500,1640,{to:[155,1570],size:44,maxW:300});
cBubble('ask for the output. do not copy it.',1000,1640,{to:[1345,1570],size:44,maxW:300});
cLabel('tuan',130,1810); cLabel('an',1370,1810,{side:'left'});
signature();
