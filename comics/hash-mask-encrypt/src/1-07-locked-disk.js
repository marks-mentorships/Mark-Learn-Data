// size: 1500x2000
// out: comics/hash-mask-encrypt/images/1-07-locked-disk.png
// kit: tools/comic-kit.js
// kit: comics/hash-mask-encrypt/kit.js
// Reader gets: encryption at rest protects the disk, and encryption in transit protects the network. Neither hides the number from a person who may run the query.
cCaption('our warehouse is encrypted already,\nthe disk and the network. are we done?',130,{size:62,maxW:1400});
cyl(90,300,340,400,{curveFitting:1,roughness:1});hmLock(260,550,1.15);
line(430,490,1050,490,{strokeWidth:4});line(430,520,1050,520,{strokeWidth:4});rect(690,380,110,250,{stroke:'none',fill:'#fff',fillStyle:'solid'});hmLock(745,520,1.15);
frame(1050,340,390,340,'editor');text('SELECT phone',1075,480,44,'start');text('FROM users;',1075,542,44,'start');text('hoa runs it',1245,640,42);
text('the disk',260,775,50);text('the network',745,775,50);text('the query',1245,775,50);
[260,745,1245].forEach(x=>arrow([[x,800],[x+3,835],[x,875]],{strokeWidth:3.2}));
[260,745].forEach(x=>{rect(x-160,895,320,115,{strokeWidth:3.2});hmScribble(x-120,950,240,INK);});
highlight(1052,885,386,135);hmCard(1245,952,350,{h:112});
const gy=1760,s=0.55,head=gy-790*s;
person(260,gy,{s,mood:'unsure'});person(745,gy,{s,mood:'unsure'});person(1270,gy,{s,look:-1,mood:'neutral'});
lines(['somebody who','steals the disk'],260,gy+60,42,54,'middle');lines(['somebody who','listens to the network'],745,gy+60,42,54,'middle');lines(['hoa, who may','run the query'],1270,gy+60,42,54,'middle');
cBubble('i still see every number.',960,1205,{to:[1222,head+20],size:48,maxW:420});
text('a made-up number',1245,1062,38,'middle',GREY);[260,745].forEach(x=>text('unreadable',x,1062,42));
lines(['the warehouse unlocks','the data for everybody','who may run the query.'],370,1165,46,58,'middle');
signature();
