// size: 1500x2000
// out: comics/terraform/images/2-04-moved.png
// kit: tools/comic-kit.js
// Reader gets: renaming a resource looks like destroy and create, and a moved block tells Terraform it is the same thing.
cCaption('an gives a resource a better name. terraform thinks the old one is gone.',110,{size:60,maxW:1200});
text('just rename it',80,285,48,'start');
let y=frame(70,305,1360,250,'terminal','first_pet');
lines(['  # random_pet.bucket will be destroyed','  # random_pet.lake_name will be created','Plan: 1 to add, 0 to change, 1 to destroy.'],110,y+52,40,52);
const tag=(x,y,w,s)=>{rect(x,y,w,100);ell(x+34,y+50,20,20,{strokeWidth:2.4});text(s,x+w/2+24,y+64,38);};
tag(180,595,560,'homestay-lake-pretty-liger');
line(195,615,725,675,{strokeWidth:2.6}); line(195,675,725,615,{strokeWidth:2.6});
arrow([[770,645],[850,635],[930,645]]); tag(960,595,240,'?');
line(70,735,1430,735,{strokeWidth:1.6,stroke:GREY});
text('rename it, and add this',80,800,48,'start');
y=frame(70,820,760,300,'editor','main.tf');
lines(['moved {'],110,y+52,40); text('from',150,y+102,40,'start'); text('=',270,y+102,40,'start'); text('random_pet.bucket',310,y+102,40,'start');
text('to',150,y+152,40,'start'); text('=',270,y+152,40,'start'); text('random_pet.lake_name',310,y+152,40,'start'); text('}',110,y+202,40,'start');
tag(880,920,570,'homestay-lake-pretty-liger');
text('untouched',1165,1070,42,'middle',GREY);
arrow([[450,1125],[470,1165],[480,1205]],{stroke:BLUE,strokeWidth:4});
highlight(550,1300,265,50);
y=frame(70,1215,1360,200,'terminal','first_pet');
lines(['  # random_pet.bucket has moved to random_pet.lake_name','Plan: 0 to add, 0 to change, 0 to destroy.'],110,y+52,40,56);
const gy=1870,s=0.5;
person(100,gy,{s,mood:'unsure',look:1});
person(1400,gy,{s,mood:'happy',look:-1});
cBubble('same thing, new address.',500,1630,{to:[155,1570],size:44,maxW:300});
cBubble('add it before you apply. later is too late.',1000,1630,{to:[1345,1570],size:44,maxW:300});
cLabel('an',130,1810); cLabel('tuan',1370,1810,{side:'left'});
signature();
