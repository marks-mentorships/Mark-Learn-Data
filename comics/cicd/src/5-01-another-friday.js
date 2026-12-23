// size: 1500x2000
// out: comics/cicd/images/5-01-another-friday.png
// kit: tools/comic-kit.js
// Reader gets: all the parts form one pipeline, and the mistake from the first page now stops before the merge.
const tick=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.6,roughness:1});line(x-r*0.5,y,x-r*0.12,y+r*0.42,{strokeWidth:3.6,roughness:0.8});line(x-r*0.12,y+r*0.42,x+r*0.52,y-r*0.42,{strokeWidth:3.6,roughness:0.8});};
const cross=(x,y,r=30)=>{ell(x,y,r*2,r*2,{strokeWidth:2.6,roughness:1});line(x-r*0.42,y-r*0.42,x+r*0.42,y+r*0.42,{strokeWidth:3.6,roughness:0.8});line(x+r*0.42,y-r*0.42,x-r*0.42,y+r*0.42,{strokeWidth:3.6,roughness:0.8});};
cCaption('epilogue: another friday. the same rename. this time it does not get far.',130,{size:60});
const box=(x,y,a,b,c=INK)=>{rect(x,y,440,150,c===INK?{}:{stroke:GREY,strokeWidth:2.4});text(a,x+220,y+62,46,'middle',c);text(b,x+220,y+118,38,'middle',GREY);};
highlight(1185,338,140,62);
box(25,320,'git commit','hooks run');box(530,320,'pull request','lint, test, warehouse');box(1035,320,'ci-ok','one gate');
box(25,650,'merge','into main',GREY);rect(530,650,440,150,{stroke:GREY,strokeWidth:2.4});text('deploy',750,696,46,'middle',GREY);text('build, smoke test,',750,741,38,'middle',GREY);text('switch',750,783,38,'middle',GREY);box(1035,650,'live','readers: 1.4.0',GREY);
arrow([[470,395],[495,390],[524,395]]);arrow([[975,395],[1000,390],[1029,395]]);
arrow([[1060,478],[800,560],[450,575],[250,642]],{stroke:GREY,strokeWidth:2.4});
arrow([[470,725],[495,720],[524,725]],{stroke:GREY,strokeWidth:2.4});arrow([[975,725],[1000,720],[1029,725]],{stroke:GREY,strokeWidth:2.4});
line(1360,290,1460,390,{strokeWidth:9});line(1460,290,1360,390,{strokeWidth:9});
rect(940,510,510,80,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});text('status as booking_status',1195,563,40);
[['lint',1],['test (3.12)',1],['test (3.13)',1],['warehouse',0],['ci-ok',0]].forEach(([n,ok],i)=>{const y=885+i*66;(ok?tick:cross)(110,y-14,27);text(n,165,y,42,'start');});
rect(70,832,400,346,{strokeWidth:2.2});
text('column named "status"',960,960,48);text('dbt build found it',960,1025,40,'middle',GREY);
arrow([[640,1045],[560,1065],[485,1060]],{strokeWidth:2.6});
text('a version tag starts the release page',960,1140,38,'middle',GREY);
const gy=1880,s=0.55,head=gy-790*s;
person(190,gy,{s,pose:'rest',mood:'happy',look:1});
person(1310,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('red, on friday, on my branch. nobody else saw it.',560,1340,{to:[250,head+40],size:44,maxW:500});
cBubble('and linh sleeps through it.',860,1650,{to:[1250,head+40],size:44,maxW:500});
cLabel('an',220,1720);cLabel('tuan',1280,1800,{side:'left'});
signature();
