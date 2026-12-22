// size: 1500x2000
// out: comics/terminal/images/2-04-rm-has-no-undo.png
// kit: tools/comic-kit.js
// Reader gets: rm deletes for good with no trash can, so look with ls before you delete with a wildcard.
cCaption('rm deletes a file. there is no trash can and no undo.',130,{size:62,maxW:1200});
const y=frame(70,300,860,640,'terminal','homestay');
text('1  look first',110,y+70,40,'start',GREY);
highlight(100,y+100,394,58);
lines(['$ ls exports/*.tmp','exports/load1.tmp','exports/load2.tmp'],110,y+142,44,64);
text('2  then delete',110,y+350,40,'start',GREY);
const c='$ rm exports/*.tmp', sx=418;
text(c,110,y+422,44,'start');
ell(sx,y+404,46,52,{stroke:BLUE,strokeWidth:3.5,roughness:1});
line(sx,y+434,sx+30,y+480,{strokeWidth:2.4});
text('* means anything',sx+40,y+520,40,'middle',GREY);
text('exports',1000,370,46,'start');
line(1025,390,1025,720);
[[470,'load1.tmp'],[580,'load2.tmp']].forEach(([fy,n])=>{line(1025,fy,1070,fy);text(n,1085,fy+14,44,'start');
  line(1080,fy+22,1300,fy-22,{strokeWidth:4});line(1080,fy-22,1300,fy+22,{strokeWidth:4});});
line(1025,720,1070,720); rect(1080,680,170,80); text('2020',1165,735,44);
text('untouched',1165,810,38,'middle',GREY);
rect(420,956,660,84); text('not sure?  rm -i  asks first',750,1012,44);
const gy=1890,s=0.55,head=gy-790*s;
person(260,gy,{s,look:1});
person(1240,gy,{s,mood:'unsure',look:-1});
cBubble('always run ls with the same pattern first.',370,1232,{to:[265,head-4],size:46,maxW:440});
cBubble('two old files. nothing else. ok, delete.',1120,1232,{to:[1235,head-4],size:46,maxW:440});
cLabel('tuan',300,1750); cLabel('an',1200,1750,{side:'left'});
signature();
