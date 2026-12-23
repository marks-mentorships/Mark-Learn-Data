// size: 1500x2000
// out: comics/ingestion/images/1-02-no-copy-today.png
// kit: tools/comic-kit.js
// Reader gets: the answers live in the app database, but questions belong on a copy, and someone has to make that copy every day.
cCaption('one morning the copy did not arrive. linh has a question anyway.',140,{size:60,maxW:1200});
cyl(150,330,240,290); text('app db',270,500,48);
rect(430,380,80,140,{strokeWidth:2.6}); line(452,500,488,500,{strokeWidth:2});
text('guests book here,',300,675,40); text('keep it fast',300,725,40);
cyl(1110,330,240,290); text('warehouse',1230,500,44);
text('questions go here',1230,675,40);
highlight(615,375,350,70);
text('the daily copy',790,427,48);
curve([[540,480],[610,478],[690,480]],{stroke:BLUE,strokeWidth:4,strokeLineDash:[18,16],disableMultiStroke:true});
arrow([[880,480],[990,478],[1090,480]],{stroke:BLUE,strokeWidth:4,strokeLineDash:[18,16],disableMultiStroke:true});
rect(230,765,1040,140,{strokeWidth:2.4,stroke:GREY});
text('practice copy: 500 bookings, 4 recorded days,',750,822,42,'middle',GREY);
text('replayed one by one',750,880,42,'middle',GREY);
const gy=1860,s=0.6,head=gy-790*s;
person(250,gy,{s,mood:'happy',look:1});
person(750,gy,{s,mood:'unsure'});
person(1250,gy,{s,look:-1});
cBubble('how many bookings did we have yesterday?',260,1115,{to:[250,head],size:44,maxW:340});
cBubble('i can\u2019t say. the copy is missing.',745,1140,{to:[750,head],size:44,maxW:340});
cBubble('learn it on a small practice copy. then the job is yours.',1205,1125,{to:[1250,head],size:44,maxW:390});
cLabel('linh',250-70*s,gy-380*s,{side:'left'});
cLabel('an',750+70*s,gy-380*s);
cLabel('tuan',1250-70*s,gy-380*s,{side:'left'});
signature();
