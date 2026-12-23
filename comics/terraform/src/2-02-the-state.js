// size: 1500x2000
// out: comics/terraform/images/2-02-the-state.png
// kit: tools/comic-kit.js
// Reader gets: the state is the file where Terraform ties each address in your code to the real thing it made.
cCaption('terraform keeps notes. the notes are called the state.',120,{size:62,maxW:1200});
text('your code',230,320,44,'middle',GREY); text('the state',720,320,44,'middle',GREY); text('the real thing',1225,320,44,'middle',GREY);
rect(30,360,400,330); text('main.tf',230,420,40); line(30,445,430,445,{strokeWidth:2});
text('random_pet.bucket',230,542,38);
rect(470,360,500,330); text('terraform.tfstate',720,420,40); line(470,445,970,445,{strokeWidth:2});
highlight(484,492,474,160);
text('random_pet.bucket',720,532,38); text('=',720,578,38); text('homestay-lake-pretty-liger',720,628,38);
// bucket tag
curve([[1100,485],[1085,420],[1150,390],[1230,400]],{strokeWidth:2.4});
rect(990,460,495,140); ell(1100,485,22,22,{strokeWidth:2.4}); text('homestay-lake-pretty-liger',1237,550,38);
line(412,530,540,522,{strokeWidth:2.4}); line(952,612,1000,590,{strokeWidth:2.4});
const y=frame(90,720,1320,610,'terminal','first_pet');
const L=(s,i,x=130)=>text(s,x,y+55+i*46,38,'start');
L('$ terraform state list',0); L('random_pet.bucket',1);
L('$ terraform state show random_pet.bucket',2.4); L('# random_pet.bucket:',3.4);
L('resource "random_pet" "bucket" {',4.4);
[['id','"homestay-lake-pretty-liger"'],['length','2'],['prefix','"homestay-lake"'],['separator','"-"']].forEach(([n,v],i)=>{
  L(n,5.4+i,195);L('=',5.4+i,400);L(v,5.4+i,440);});
L('}',9.4);
text('random_pet makes up a name',750,1380,40,'middle',GREY);
text('without the state, terraform would make everything again',750,1432,40,'middle',GREY);
const gy=1870,s=0.5,head=gy-790*s;
person(100,gy,{s,mood:'happy',look:1});
person(1400,gy,{s,mood:'happy',look:-1});
cBubble('so that is how it knows what is already there.',495,1665,{to:[150,1570],size:42,maxW:340});
cBubble('read it with commands. never edit it by hand.',1005,1665,{to:[1350,1570],size:42,maxW:340});
cLabel('an',130,1810); cLabel('tuan',1370,1810,{side:'left'});
signature();
