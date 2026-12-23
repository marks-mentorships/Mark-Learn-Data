// size: 1500x2000
// out: comics/terraform/images/2-07-validation.png
// kit: tools/comic-kit.js
// Reader gets: a validation block stops a bad value at the plan, before anything is built.
cCaption('somebody types prd. the code says no.',130,{size:64});
let y=frame(60,200,1380,590,'editor','main.tf');
const T=(s,x,i)=>text(s,x,y+48+i*46,38,'start');
T('variable "environment" {',100,0);
T('type',138,1);T('=',285,1);T('string',320,1);
T('default',138,2);T('=',285,2);T('"dev"',320,2);
T('validation {',138,4);
T('condition',176,5);T('=',478,5);T('contains(["dev", "staging", "prod"], var.environment)',512,5);
T('error_message',176,6);T('=',478,6);T('"environment must be dev, staging or prod."',512,6);
T('}',138,7);T('}',100,8);
arrow([[240,685],[330,740],[420,815]]);
y=frame(60,825,1380,380,'terminal','variables');
highlight(92,y+244,798,50);
lines(['$ terraform plan -var environment=prd','...','Error: Invalid value for variable','...','environment must be dev, staging or prod.'],100,y+52,40,56);
// prd stopped at the gate
rect(140,1290,170,90); text('prd',225,1352,48);
arrow([[320,1335],[400,1330],[480,1335]]);
line(520,1250,520,1440,{strokeWidth:8}); line(560,1250,560,1440,{strokeWidth:8});
[1280,1340,1400].forEach(v=>line(505,v,575,v-20,{strokeWidth:4}));
const tick=(x,y)=>{line(x,y-14,x+14,y);line(x+14,y,x+40,y-36);};
['dev','staging','prod'].forEach((n,i)=>{const v=1295+i*56;text(n,630,v,42,'start');tick(820,v);});
text('prd',630,1463,42,'start');line(822,1430,858,1464,{strokeWidth:4});line(858,1430,822,1464,{strokeWidth:4});
curve([[990,1290],[995,1260],[1110,1260],[1135,1290]]); rect(990,1290,420,170); text('empty',1200,1395,44,'middle',GREY);
const gy=1880,s=0.48,head=gy-790*s;
person(100,gy,{s,mood:'unsure',look:1});
person(1400,gy,{s,mood:'happy',look:-1});
// bao's laptop
rect(175,1790,110,70,{strokeWidth:2.6}); line(155,1875,305,1875,{strokeWidth:4}); line(175,1860,155,1875); line(285,1860,305,1875);
cBubble('i forgot one letter.',500,1650,{to:[155,head+10],size:44,maxW:300});
cBubble('and nothing was built. perfect.',1000,1650,{to:[1345,head+10],size:44,maxW:300});
text('bao',100,1945,40); cLabel('an',1360,1815,{side:'left'});
signature();
