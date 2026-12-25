// size: 1500x2000
// out: comics/etl-vs-elt/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: ETL changes the data in front of the warehouse door. ELT loads it raw and changes it behind the door.
// a wall edge at x with an open door: the gap goes from y to y+h, the leaf swings to the left
const openDoor=(x,y,h,w=90)=>{rect(x-9,y,18,h,{stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0});
  add(rc.polygon([[x,y],[x-w,y+34],[x-w,y+h+34],[x,y+h]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3})));ell(x-w+18,y+h*0.55,14,18,{strokeWidth:2.6});};

const tBlock=(x,y,z)=>{rect(x,y,z,z,{fill:'#fff',fillStyle:'solid',strokeWidth:4.5});text('T',x+z/2,y+z*0.82,z*0.85);};
text('ETL vs ELT',W/2,290,190);
highlight(676,372,672,74);
text('same three letters. where do you put the T?',W/2,425,56);
cyl(690,540,750,1280,{strokeWidth:4});
text('the warehouse',1065,860,76);
openDoor(690,1090,620,115);
text('ETL',365,1235,140);text('ELT',910,1235,140);
tBlock(230,1390,300);tBlock(760,1390,300);
person(125,1690,{s:0.8,mood:'happy',look:1});
person(1255,1690,{s:0.8,mood:'happy',look:-1});
signature();
