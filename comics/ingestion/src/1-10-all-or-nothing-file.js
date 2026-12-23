// size: 1500x2000
// out: comics/ingestion/images/1-10-all-or-nothing-file.png
// kit: tools/comic-kit.js
// Reader gets: write to a temporary file and rename it at the end, so a half-written file never looks complete.
cCaption('an saves the raw rows to a file first. what if it stops in the middle?',120,{size:60,maxW:1200});
const g0=svg.childNodes.length;
const rows=(x,y,n)=>{for(let i=0;i<n;i++)line(x,y+i*40,x+240,y+i*40,{strokeWidth:2,stroke:GREY});};
text('straight to the file',60,330,48,'start');
// torn file
const torn=[[100,370],[420,370],[420,530],[370,500],[320,545],[260,505],[200,550],[150,510],[100,540],[100,370]];
for(let i=1;i<torn.length;i++)line(...torn[i-1],...torn[i],{strokeWidth:3,roughness:0.8});
rows(140,410,3);
text('bookings.jsonl',260,610,42);
text('looks finished. it is not.',520,470,44,'start');
line(1180,420,1270,510,{strokeWidth:6});line(1270,420,1180,510,{strokeWidth:6});
line(60,680,1440,680,{strokeWidth:1.6,stroke:GREY});
text('temporary name first',60,750,48,'start');
highlight(349,1050,84,60);
rect(100,790,320,220); rows(140,840,3);
text('filling up',260,980,40,'middle',GREY);
text('bookings.jsonl.tmp',260,1095,42);
arrow([[450,900],[700,890],[950,900]]);
text('all rows are in: rename',700,860,42);
rect(980,790,320,220); rows(1020,840,5);
text('bookings.jsonl',1140,1095,42);
curve([[1330,890],[1355,915],[1370,935]],{strokeWidth:6});curve([[1370,935],[1400,870],[1445,820]],{strokeWidth:6});
rect(420,1125,660,80,{strokeWidth:2.4}); text('os.replace(tmp, path)',750,1180,44);
text('if it fails, the old file is untouched',750,1255,42,'middle',GREY);
[...svg.childNodes].slice(g0).forEach(e=>e.setAttribute('transform','translate(0,-40)'));
const gy=1890,s=0.42,head=gy-790*s;
person(250,gy,{s,look:1});
person(1250,gy,{s,mood:'happy',look:-1});
cBubble('so the real name means: this file is complete.',500,1360,{to:[255,head],size:44,maxW:640});
cBubble('all of it, or none of it.',1195,1360,{to:[1245,head],size:44,maxW:300});
cLabel('tuan',250+65*s,gy-380*s);
cLabel('an',1250-65*s,gy-380*s,{side:'left'});
signature();
