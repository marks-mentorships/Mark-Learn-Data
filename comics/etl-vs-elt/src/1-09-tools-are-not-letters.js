// size: 1500x2000
// out: comics/etl-vs-elt/images/1-09-tools-are-not-letters.png
// kit: tools/comic-kit.js
// Reader gets: a tool is not a letter. Spark can run before the load or after it, and dbt can run on Spark. Ask if the work happens before the load or after it.
// a wall edge at x with an open door: the gap goes from y to y+h, the leaf swings to the left
const openDoor=(x,y,h,w=90)=>{rect(x-9,y,18,h,{stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0});
  add(rc.polygon([[x,y],[x-w,y+34],[x-w,y+h+34],[x,y+h]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3})));ell(x-w+18,y+h*0.55,14,18,{strokeWidth:2.6});};

const box=(t,x,y,w,h,z=46)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text(t,x+w/2,y+h/2+z*0.32,z);};
cCaption('linh thinks Spark means ETL and dbt means ELT. not always.',140,{size:62,maxW:1200});
line(750,320,750,1290,{strokeWidth:5});openDoor(750,1020,240,100);
text('before the load',345,375,50);text('after the load',1175,375,50);
// left: files, Spark, clean files through the door
box('raw files',185,440,320,100);arrow([[345,548],[341,590],[345,632]],{strokeWidth:3.2});
box('Spark',210,642,270,146,68);rect(210,642,270,146,{strokeWidth:5});
arrow([[345,796],[341,836],[345,876]],{strokeWidth:3.2});box('clean files',185,886,320,100);
arrow([[345,994],[420,1130],[610,1160],[800,1160]],{strokeWidth:3.2});
text('load',860,1174,44);
text('ETL',345,1265,110);
// right: raw tables, Spark, clean tables
box('raw tables',1015,440,320,100);arrow([[1175,548],[1171,590],[1175,632]],{strokeWidth:3.2});
rect(1040,642,270,146,{strokeWidth:5});text('Spark',1175,737,68);
arrow([[1175,796],[1171,836],[1175,876]],{strokeWidth:3.2});box('clean tables',1015,886,320,100);
box('dbt',832,665,120,100,48);arrow([[954,715],[992,711],[1032,715]],{strokeWidth:3.2});
text('sends SQL',898,820,40);
text('ELT',1175,1265,110);
const gy=1880,s=0.6,head=gy-790*s;
person(200,gy,{s,look:1,mood:'unsure'});person(1265,gy,{s,look:-1,mood:'happy'});
cBubble('the same tool, on both sides?',550,1430,{to:[218,head-2],size:46,maxW:400});
cBubble('is it before the load,\nor after? that decides,\nnot the tool.',775,1725,{to:[1208,head+80],size:46,maxW:640});
cLabel('linh',250,gy-150*s);cLabel('an',1315,gy-200*s);
signature();
