// size: 1500x2000
// out: comics/replication-vs-sharding/images/1-03-a-spare.png
// kit: tools/comic-kit.js
// kit: comics/replication-vs-sharding/kit.js
// Reader gets: when the main database dies, a copy can take over (failover). But a copy is not a backup: a row that somebody deletes in the main database is soon deleted in the copy too.
cCaption('a copy is also a spare.\nbut it is not a backup.',150,{size:64,maxW:1300});
const pg=(x,y,t,gone,c,hl)=>{const b=rvBook(x,y,330,270,{title:t,size:44,stroke:c});if(hl)highlight(x+58,b+68,256,56);
  [11,44,148].forEach((k,i)=>{const yy=b+58+i*56;text('booking '+k,x+72,yy,44,'start',c||INK);if(gone&&k===44)line(x+60,yy-14,x+312,yy-17,{strokeWidth:5});});};
// panel 1: the main one dies
rect(60,320,1380,560,{strokeWidth:3.2});
text('what if the main database dies?',100,395,50,'start');
pg(130,470,'main database',false,GREY);rvCross(303,620,4.2,{strokeWidth:7});
arrow([[505,600],[590,575],[690,600]],{strokeWidth:3.6,stroke:BLUE});
pg(720,470,'copy 1');
text('a copy takes over',890,818,46);lines(['changes not copied yet','can be lost'],300,800,38,46,'middle',GREY);
person(1290,850,{s:0.5,look:-1,mood:'happy'});cLabel('tuan',1255,700,{side:'left',size:44});
text('failover',595,680,46);
// panel 2: a wrong DELETE
rect(60,910,1380,680,{strokeWidth:3.2});
text('what if tuan deletes booking 44 by mistake?',100,985,50,'start');
pg(110,1050,'main database',true);
arrow([[465,1190],[495,1186],[530,1190]],{strokeWidth:3.4});
pg(555,1050,'copy 1',true);
text('gone',280,1395,46);text('soon gone here too',730,1395,46);
// the drawer with the notebook of last night
pg(1010,1050,'last night',false,null,true);
add(rc.polygon([[985,1314],[1385,1314],[1405,1456],[965,1456]],O({strokeWidth:3.4,roughness:1,fill:'#fff',fillStyle:'solid'})));
ell(1185,1420,60,22,{strokeWidth:3});text('backup',1185,1384,48);
text('a backup is an old notebook that nobody changes.',750,1540,46);
const gy=1945,s=0.4;
person(170,gy,{s,look:1,mood:'happy'});cLabel('an, analyst',205,1880,{size:42});
cBubble('a copy for a broken machine,\na backup for a mistake.\ni want both.',905,1765,{to:[212,gy-745*s],size:44,maxW:700});
signature();
