// size: 1500x2000
// out: comics/scd-vs-snapshots/images/1-03-type-3-one-step-back.png
// kit: tools/comic-kit.js
// Reader gets: type 3 adds a column for the value before, so it answers two questions, and everything older is gone.
const tick=(x,y)=>{curve([[x-34,y],[x-20,y+20],[x-12,y+26]],{strokeWidth:5});curve([[x-12,y+26],[x+6,y-8],[x+34,y-34]],{strokeWidth:5});};
const cross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5});line(x+22,y-22,x-22,y+22,{strokeWidth:5});};

cCaption('type 3 adds a column: the price before this one.',140,{size:64,maxW:1100});
text('nightly_price_vnd',565,360,40,'middle',GREY);text('previous_price_vnd',985,360,40,'middle',GREY);
const v3=[['2019-10-26','600,000','NULL'],['2020-02-01','700,000','600,000'],['2020-05-20','900,000','700,000']];
v3.forEach(([d,a,b],i)=>{const y=385+i*185;text(d,60,y+68,42,'start',GREY);
  rect(360,y,410,105);rect(770,y,430,105);text(a,565,y+72,56);text(b,985,y+72,b==='NULL'?46:56,'middle',b==='NULL'?GREY:INK);});
[0,1].forEach(i=>{const y=385+i*185;arrow([[620,y+110],[740,y+145],[880,y+178]],{strokeWidth:3});});
text('one row, drawn on three dates',780,922,42,'middle',GREY);
// the bin
arrow([[1205,625],[1330,640],[1355,760]],{stroke:BLUE,strokeWidth:4});
line(1245,800,1268,960);line(1465,800,1442,960);line(1268,960,1442,960);ell(1355,800,220,44);
text('600,000',1355,896,38,'middle',GREY);text('gone',1355,1010,44);
[['now?','900,000'],['before?','700,000'],['on 4 january?','']].forEach(([q,a],i)=>{const y=1080+i*215;rect(850,y,560,180,{strokeWidth:3});
  text(q,885,y+66,46,'start',GREY);if(a){text(a,885,y+145,56,'start');tick(1320,y+105);}else cross(1320,y+100);});
const gy=1870,s=0.6,head=gy-790*s;
person(330,gy,{s,mood:'unsure',look:1});
cBubble('i can go one step back. not two.',430,1140,{to:[335,head-6],size:48,maxW:460});
cLabel('an',385,1720);
signature();
