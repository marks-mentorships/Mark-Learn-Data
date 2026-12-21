// size: 1500x2000
// out: comics/analytics-stack/images/1-10-biases.png
// kit: tools/comic-kit.js
// Reader gets: the six opinions this story follows about a good stack, and an's conclusion that step one is a warehouse.
cCaption('an pins up six opinions about a good stack. this story builds on them.',170,{size:60});
const cards=[['ELT','over ETL'],['cloud warehouse','over on-premise'],['MPP databases','over Hadoop-like'],
  ['data modeling','is essential'],['SQL-based','over non-SQL'],['analytics workflow','over pretty charts']];
highlight(80+320-100,330+62,200,72);
cards.forEach(([a,b],i)=>{const x=80+(i%2)*700,y=330+Math.floor(i/2)*230;
  rect(x,y,640,200);ell(x+320,y+8,18,18,{fill:INK,fillStyle:'solid',strokeWidth:1});
  text(String(i+1),x+30,y+55,38,'start',GREY);text(a,x+320,y+115,54);text(b,x+320,y+172,42,'middle',i===3?INK:GREY);});
// people
const gy=1880,s=0.6,head=gy-790*s;
person(400,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1100,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('great. can we add the crm and the city sheet too?',400,1170,{to:[405,head],size:44,maxW:480});
cBubble('the replica is only the app db. we need a warehouse.',1100,1170,{to:[1095,head],size:44,maxW:480});
cLabel('linh',400-70*s,gy-380*s,{side:'left'});
cLabel('an',1100+70*s,gy-380*s);
signature();
