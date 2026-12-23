// size: 1500x2000
// out: comics/terraform/images/3-07-move-into-a-module.png
// kit: tools/comic-kit.js
// Reader gets: moving a resource into a module changes its address, so it needs a moved block to stay the same thing.
const codeRows=(rows,x,y,size,lh,eq)=>rows.forEach((r,i)=>{const b=y+i*lh;if(Array.isArray(r)){text(r[0],x,b,size,'start');text('=',x+eq,b,size,'start');text(r[1],x+eq+size*0.9,b,size,'start');}else text(r,x,b,size,'start');});

cCaption('an tidies the old code into a module. the address changes again.',130,{size:60,maxW:1200});
text('without moved',750,315,40,'middle',GREY);
text('Plan: 2 to add, 0 to change, 2 to destroy.',750,375,42);
line(300,368,1200,355,{strokeWidth:5});
const tag=(cx,y)=>{rect(cx-270,y,540,80,{strokeWidth:2.6});ell(cx-250,y+40,16,16,{strokeWidth:2});text('homestay-lake-pretty-liger',cx+10,y+53,38);};
rect(40,500,600,230);text('random_pet.lake_name',340,565,42);tag(340,610);
rect(800,440,670,320,{strokeWidth:5});text('module.lake',1135,500,46);
rect(835,525,600,210,{strokeWidth:2.4});text('random_pet.name',1135,585,42);tag(1135,625);
arrow([[645,610],[720,590],[795,610]],{stroke:BLUE,strokeWidth:5});text('moved',720,555,40);
frame(230,810,1040,340,'editor','main.tf');
codeRows(['moved {'],270,935,42,54);
codeRows([['from','random_pet.lake_name'],['to','module.lake.random_pet.name']],310,989,42,54,120);
codeRows(['}'],270,1097,42,54);
frame(60,1190,1380,260,'terminal','move_into_a_module');
highlight(90,1372,810,54);
lines(['  # random_pet.lake_name has moved to module.lake.random_pet.name','...','Plan: 0 to add, 0 to change, 0 to destroy.'],100,1305,40,54);
text('one moved block for each resource. the readme file needs one too.',750,1515,38,'middle',GREY);
const gy=1925,s=0.5,head=gy-790*s;
person(260,gy,{s,pose:'think',mood:'happy',look:1});
cBubble('i know this trick. zero to destroy.',860,1690,{to:[325,head+40],size:48,maxW:520});
cLabel('an',260-60*s,gy-380*s,{side:'left'});
signature();
