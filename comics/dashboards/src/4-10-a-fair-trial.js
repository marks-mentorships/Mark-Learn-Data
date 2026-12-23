// size: 1500x2000
// out: comics/dashboards/images/4-10-a-fair-trial.png
// kit: tools/comic-kit.js
// Reader gets: set the weights before the demos, and drop a tool that fails a must-have even if its total is high.
cCaption('four tools, the same task, and weights written down before the first demo.',150,{size:62,maxW:1250});
highlight(956,713,70,64);
rect(30,320,1440,640,{strokeWidth:3});line(30,410,1470,410,{strokeWidth:2.4});line(30,860,1470,860,{strokeWidth:2.4});
[570,710,900,1090,1280].forEach(x=>line(x,320,x,960,{strokeWidth:1.4,stroke:GREY}));
const mid=[805,995,1185,1375];
text('question',50,380,38,'start',GREY);text('weight',690,380,38,'end',GREY);
['Harbor','Pebble','Lotus','Bamboo'].forEach((n,i)=>text(n,mid[i],380,40));
[['speaks SQL',2,3,3,1,2],['data stays in the warehouse',1,3,3,3,1],['our team can run it',2,2,3,2,3],['modeling layer (must-have)',2,3,0,3,2],['fits ELT',1,3,3,2,1]].forEach((r,j)=>{const y=475+j*90;
  text(r[0],50,y,38,'start');text(String(r[1]),690,y,44,'end');r.slice(2).forEach((v,i)=>text(String(v),mid[i]+14,y,44,'end'));});
text('total (score × weight)',50,925,38,'start');
[22,18,17,16].forEach((v,i)=>text(String(v),mid[i]+22,927,48,'end'));
line(906,425,1088,945,{strokeWidth:4,roughness:0.8});
ell(mid[0],910,130,84,{stroke:BLUE,strokeWidth:4});
text('total = score × weight, added up        made-up names',W/2,1020,40,'middle',GREY);
text('a must-have is not a big weight. a 0 there means out.',W/2,1080,40,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(170,gy,{s,mood:'neutral',look:1});
person(750,gy,{s,mood:'happy'});
person(1330,gy,{s,mood:'happy',look:-1});
cBubble('pebble came second. why is it out?',440,1270,{to:[190,head],size:44,maxW:440});
cBubble('no modeling layer. we\u2019d be back to two revenues.',1080,1270,{to:[780,head],size:44,maxW:520});
cLabel('linh',215,1740);cLabel('an',795,1740);cLabel('hoa',1285,1740,{side:'left'});
signature();
