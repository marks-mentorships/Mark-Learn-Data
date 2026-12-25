// size: 1500x2000
// out: comics/vm-container-serverless/images/1-01-on-a-laptop.png
// kit: tools/comic-kit.js
// kit: comics/vm-container-serverless/kit.js
// Reader gets: a job that runs on one person's laptop stops when that laptop is closed, so it needs a computer that is always there.
cCaption("tuan's laptop counts new bookings every night.\nthen tuan goes on holiday.",130,{size:62,maxW:1550});
// the report
frame(60,320,800,610,'browser');text('new bookings',255,361,28,'start',GREY);
text('day',110,460,46,'start',GREY);text('new_bookings',810,460,46,'end',GREY);line(90,485,830,485,{strokeWidth:2.8});
highlight(88,738,744,158);
[['2020-01-13','2'],['2020-01-14','1'],['2020-01-15','3'],['2020-01-16','?'],['2020-01-17','?']].forEach(([d,n],i)=>{const y=550+i*80;text(d,110,y,50,'start');text(n,810,y,50,'end');});
// the closed laptop
vJob(1175,520,470,{size:50,h:180,sub:'every night at 2:00'});
line(1175,620,1175,770,{strokeWidth:2.6,stroke:GREY,strokeLineDash:[10,10]});
rect(945,785,460,32,{strokeWidth:3.4,fill:'#fff',fillStyle:'solid'});rect(925,817,500,28,{strokeWidth:3.4,fill:'#fff',fillStyle:'solid'});
text('closed',1175,905,46);['z','z','z'].forEach((z,i)=>text(z,1290+i*38,745-i*34,44+i*8,'middle',GREY));
const gy=1790,s=0.56,head=gy-790*s;
person(190,gy,{s,mood:'unsure',look:1});person(660,gy,{s,look:-1});person(1190,gy,{s,pose:'think',mood:'unsure',look:-1});
text('linh, founder',210,1870,44);text('an, analyst',660,1870,44);text('tuan, engineer',1190,1870,44);
// holiday: a palm tree and a suitcase
curve([[1375,gy],[1350,1640],[1372,1470]],{strokeWidth:4});curve([[1398,gy],[1374,1640],[1384,1470]],{strokeWidth:4});
[[1275,1510],[1290,1420],[1380,1390],[1445,1440],[1450,1530]].forEach(([x,y])=>curve([[1378,1470],[(1378+x)/2,Math.min(1470,y)-24],[x,y]],{strokeWidth:4}));
vCase(980,gy-110,130,110);
cBubble('where are the last two days?',315,1095,{to:[205,head-8],size:48,maxW:390});
cBubble('in a closed laptop.',790,1090,{to:[675,head-8],size:48,maxW:300});
cBubble('did i leave it on?',1215,1085,{to:[1195,head-8],size:46,maxW:290,think:true});
signature();
