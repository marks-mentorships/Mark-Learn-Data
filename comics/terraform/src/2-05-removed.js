// size: 1500x2000
// out: comics/terraform/images/2-05-removed.png
// kit: tools/comic-kit.js
// Reader gets: a removed block makes Terraform forget a thing without deleting it, so another team can take it over.
cCaption('hoa\u2019s team takes over one file. terraform must let go of it, not delete it.',100,{size:58,maxW:1250});
let y=frame(350,225,800,380,'editor','main.tf');
highlight(455,y+163,310,50);
lines(['removed {','  from = local_file.campaigns','  lifecycle {','    destroy = false','  }','}'],400,y+50,40,48);
y=frame(120,635,1260,270,'terminal','handover');
lines([' # local_file.campaigns will no longer be managed by Terraform,','    but will not be destroyed','...','Plan: 0 to add, 0 to change, 0 to destroy.'],160,y+44,38,44);
text('only delete the resource block, and the plan says: will be destroyed',750,960,38,'middle',GREY);
rect(215,1420,400,330); text('lake/campaigns.csv',415,1480,40); line(215,1505,615,1505,{strokeWidth:2});
lines(['campaign,clicks','autumn,120','winter,310'],260,1570,40,62);
for(let i=0;i<13;i++)line(720,1290+i*50,720,1320+i*50,{strokeWidth:3,stroke:GREY});
rect(775,1420,490,330); text('state',1020,1480,44); line(775,1505,1265,1505,{strokeWidth:2});
text('local_file.campaigns',1020,1590,38); line(825,1578,1215,1578,{strokeWidth:4});
text('local_file.readme',1020,1680,38);
const gy=1870,s=0.5,head=gy-790*s;
person(110,gy,{s,pose:'point',to:[240,1640],mood:'happy',look:1});
person(1385,gy,{s,mood:'happy',look:-1});
cBubble('this file is ours now, right?',350,1140,{to:[120,head-6],size:44,maxW:360});
cBubble('yes. terraform forgets it. the file stays.',1130,1140,{to:[1380,head-6],size:44,maxW:400});
text('hoa',110,1940,40); cLabel('an',1350,1830,{side:'left'});
signature();
