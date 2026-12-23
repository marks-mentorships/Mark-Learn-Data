// size: 1500x2000
// out: comics/terraform/images/1-03-say-what-must-exist.png
// kit: tools/comic-kit.js
// Reader gets: infrastructure as code means a text file says what must exist, and Terraform works out the steps.
const paper=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3});};
const pail=(cx,y,w,h)=>{line(cx-w/2,y,cx-w*0.36,y+h);line(cx+w/2,y,cx+w*0.36,y+h);curve([[cx-w*0.36,y+h],[cx,y+h+w*0.09],[cx+w*0.36,y+h]]);ell(cx,y,w,w*0.24,{fill:'#fff',fillStyle:'solid'});};
const doc=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});[0.3,0.52,0.74].forEach(f=>line(x+w*0.18,y+h*f,x+w*0.82,y+h*f,{strokeWidth:2}));};
const crate=(x,y,w,h)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});[0.25,0.5,0.75].forEach(f=>line(x+w*f,y+16,x+w*f,y+h-16,{strokeWidth:2}));};

cCaption('infrastructure as code: a file says what must exist. terraform builds it.',150);
paper(60,520,420,330);text('main.tf',270,590,48);line(60,620,480,620,{strokeWidth:2});
highlight(95,682,350,58);text('what must exist',270,725,46);
[775,815].forEach((y,i)=>line(110,y,[420,330][i],y,{strokeWidth:2}));
arrow([[490,690],[545,685],[600,690]]);
rect(610,610,300,160);text('terraform',760,708,50);
arrow([[915,640],[1040,540],[1170,500]]);arrow([[920,690],[1040,690],[1150,690]]);arrow([[915,740],[1040,850],[1160,900]]);
doc(1200,420,130,160);crate(1175,625,210,135);pail(1280,840,180,140);
// plug
rect(660,830,90,70);line(685,830,685,772);line(725,830,725,772);
// notebook
rect(850,820,110,140);[0,1,2,3].forEach(i=>ell(850,842+i*32,20,14,{strokeWidth:2}));[855,890,925].forEach(y=>line(875,y,940,y,{strokeWidth:2}));
const L={stroke:GREY,strokeWidth:2};
text('plan: the list of changes it would make',760,390,40);line(760,410,760,595,L);
text('resource: one thing you want',60,975,40,'start');line(250,930,250,855,L);
text('provider: a plugin for one kind of system',40,1060,38,'start');line(705,905,705,1022,L);
text('state: what it has built',830,1040,40,'start');line(905,968,930,995,L);
const tick=(x,y)=>curve([[x,y-18],[x+16,y],[x+48,y-48]],{strokeWidth:5,roughness:0.8});
['review it','repeat it','rebuild it'].forEach((s,i)=>{const x=200+i*420;tick(x,1145);text(s,x+70,1145,52,'start');});
text('it rebuilds the bucket. the data that was inside',W/2,1225,40,'middle',GREY);text('does not come back.',W/2,1275,40,'middle',GREY);
const gy=1870,s=0.6,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});person(1330,gy,{s,mood:'happy',look:-1});
cBubble('so it is a script?',960,1430,{to:[1270,head+30],size:48,maxW:420});
cBubble('no. you write the end result, not the steps.',670,1680,{to:[230,head+60],size:46,maxW:400});
cLabel('tuan',215,1760);cLabel('an',1285,1760,{side:'left'});
signature();
