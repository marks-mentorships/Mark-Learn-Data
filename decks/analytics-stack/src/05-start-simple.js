// size: 2000x1125
// out: decks/analytics-stack/images/05-start-simple.png
// Reader gets: pointing a BI tool at a read-only replica protects the app database from heavy reports.
const bars=(x,base,hs)=>{line(x-20,base,x+hs.length*70,base,{strokeWidth:2.4});hs.forEach((h,i)=>rect(x+i*70,base-h,46,h,{fill:'#999',fillStyle:'hachure',hachureGap:8,strokeWidth:2.4}));};
text('start simple: a read replica',1000,115,80);
// row 1 : direct
text('before',60,300,56,'start');
person(300,545,{s:0.4,mood:'unsure',look:1});text('app users',300,605,38);
cyl(600,330,220,210);text('app db',710,450,40);
arrow([[400,430],[480,418],[585,430]],{strokeWidth:2.8});
text('analytics',1630,252,46);
const ty=frame(1400,270,460,290,'browser');bars(1500,ty+200,[60,120,90,150]);
arrow([[1385,410],[1100,375],[845,420]],{strokeWidth:3});
text('heavy report',1110,335,42);
ell(710,268,290,80,{stroke:BLUE,strokeWidth:2.8});text('app slow!',710,283,42);
line(60,640,1940,640,{strokeWidth:2,stroke:GREY});
// row 2 : replica
text('after',60,830,56,'start');
person(300,985,{s:0.4,mood:'happy',look:1});text('app users',300,1045,38);
highlight(1020,715,330,285);
cyl(600,750,220,210);text('app db',710,870,40);
arrow([[400,860],[480,850],[585,860]],{strokeWidth:2.8});
cyl(1050,750,260,210);text('replica',1180,870,44);
arrow([[840,830],[925,815],[1030,830]],{strokeWidth:3});text('copies',935,775,38);
text('read-only copy',1180,1055,40,'middle',GREY);
text('analytics',1650,697,46);
const ty2=frame(1440,715,420,280,'browser');bars(1530,ty2+195,[60,120,90,150]);
arrow([[1430,860],[1380,845],[1330,860]],{strokeWidth:3});
signature();
