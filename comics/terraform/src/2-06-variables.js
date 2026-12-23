// size: 1500x2000
// out: comics/terraform/images/2-06-variables.png
// kit: tools/comic-kit.js
// Reader gets: a variable is an input, so the same code works for dev and prod with different values.
cCaption('the word dev is typed in everywhere. an turns it into an input.',100,{size:60,maxW:1200});
let y=frame(40,230,900,490,'editor','main.tf');
highlight(418,y+254,284,48);
lines(['variable "environment" {','  type = string','}','','resource "local_file" "config" {','  filename = "lake/${var.environment}/config.json"','  ...','}'],70,y+52,38,48);
rect(990,230,480,140); text('terraform.tfvars',1230,280,40,'middle',GREY); text('environment = "dev"',1230,340,40);
arrow([[990,330],[820,420],[700,495],[655,558]],{stroke:BLUE,strokeWidth:4});
text('who wins',1230,440,46);
line(1010,465,1010,725); line(1450,465,1450,725);
['-var','terraform.tfvars','TF_VAR_environment','default'].forEach((r,i)=>{const ry=525+i*62;line(1010,ry+12,1450,ry+12);text(r,1230,ry,38);});
text('$ terraform plan -var environment=prod',1100,800,38);
rect(60,830,640,170); text('lake/dev/config.json',380,930,44);
text('applied, with the value from the paper',380,1055,38);
rect(780,830,640,170,{stroke:GREY,strokeLineDash:[16,14]}); text('lake/prod/config.json',1100,930,44,'middle',GREY);
text('only a plan. nothing is made yet',1100,1055,38,'middle',GREY);
rect(130,1120,1240,130,{strokeWidth:5});
text('!',185,1210,80); text('one folder has one state. here prod would replace dev.',790,1198,42);
const gy=1870,s=0.6,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('the code stays. only the value changes.',900,1470,{to:[380,head+20],size:48,maxW:460});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
