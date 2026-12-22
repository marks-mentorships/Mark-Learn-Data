// size: 1500x2000
// out: comics/terminal/images/2-02-mkdir-and-touch.png
// kit: tools/comic-kit.js
// Reader gets: mkdir makes folders, -p makes the missing ones on the way, and touch makes an empty file.
cCaption('linh has a question. first an makes a place to work.',140,{size:62});
const y=frame(70,300,1360,430,'terminal','homestay');
highlight(256,y+160,62,56);
lines(['$ mkdir reports/2020','mkdir: reports: No such file or directory','$ mkdir -p reports/2020'],110,y+70,42,66);
text('$ touch reports/2020/notes.md',110,y+330,42,'start');
line(290,y+220,330,y+242,{strokeWidth:2.6});
text('make the missing folders too',335,y+264,40,'start',GREY);
text('reports',520,800,48,'start');
line(545,815,545,865); line(545,865,590,865); text('2020',605,878,48,'start');
line(630,893,630,943); line(630,943,675,943); text('notes.md',690,956,48,'start');
text('empty file',900,956,40,'start',GREY);
const gy=1880,s=0.74,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1270,gy,{s,mood:'happy',look:-1});
cBubble('which city books the most?',350,1120,{to:[240,head-4],size:46,maxW:420});
cBubble('give me a folder and a minute.',1140,1120,{to:[1260,head-4],size:46,maxW:420});
cLabel('linh',285,1680); cLabel('an',1215,1680,{side:'left'});
signature();
