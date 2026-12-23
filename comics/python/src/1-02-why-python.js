// size: 1500x2000
// out: comics/python/images/1-02-why-python.png
// kit: tools/comic-kit.js
// Reader gets: SQL answers questions about a table, and Python does the work around it: fetch, clean, run, repeat.
cCaption('every morning an does the same five things by hand. SQL only does one of them.',150,{size:60,maxW:1350});
const box=(cx,cy,t)=>{rect(cx-250,cy-55,500,110,{strokeWidth:3});text(t,cx,cy+15,42);};
box(750,380,'1 get the export');box(1180,590,'2 fix the typos');box(1125,930,'3 take out the commas');box(390,930,'4 run the SQL');box(320,590,'5 send the answer');
arrow([[1010,385],[1120,420],[1180,525]]);
arrow([[1220,655],[1225,770],[1170,865]]);
arrow([[875,935],[750,950],[652,935]]);
arrow([[330,865],[280,770],[280,655]]);
arrow([[320,525],[380,420],[490,385]],{stroke:BLUE,strokeWidth:4});
highlight(562,690,345,72);text('again tomorrow',735,740,44);
text('SQL',480,845,48);
text('by hand, by an',750,560,42,'middle',GREY);
[[750,515,750,450],[900,555,924,565],[600,555,578,565]].forEach(a=>line(...a,{stroke:GREY,strokeWidth:2}));
curve([[880,575],[916,660],[940,780],[990,872]],{stroke:GREY,strokeWidth:2,roughness:0.6});
const gy=1860,s=0.52,head=gy-790*s;
person(340,gy,{s,pose:'think',mood:'unsure',look:1});person(1130,gy,{s,look:-1});
text('an',340,gy+80,48);text('tuan',1130,gy+80,48);
cBubble('the question takes one minute. the rest takes the morning.',390,1235,{to:[345,head],size:46,maxW:500});
cBubble('take this practice folder. let python do the rest.',1100,1235,{to:[1125,head],size:46,maxW:440});
signature();
