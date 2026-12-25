// size: 1500x2000
// out: comics/etl-vs-elt/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// Reader gets: most teams can start with ELT. Add a small T first for privacy, size or strange formats. Do the full T first when only checked data is allowed in, or the warehouse is too weak.
// a wall edge at x with an open door: the gap goes from y to y+h, the leaf swings to the left
const openDoor=(x,y,h,w=90)=>{rect(x-9,y,18,h,{stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0});
  add(rc.polygon([[x,y],[x-w,y+34],[x-w,y+h+34],[x,y+h]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3})));ell(x-w+18,y+h*0.55,14,18,{strokeWidth:2.6});};

cCaption('load raw first. move work in front of the door only when you must.',130,{size:60,maxW:1200});
const mini=(y,small,big)=>{cyl(330,y+30,250,270,{strokeWidth:3.2});openDoor(330,y+125,115,55);
  if(small)text('T',175,y+240,small);if(big)text('T',470,y+247,big);};
const card=(y,name,why)=>{rect(60,y,1380,335,{strokeWidth:3.2});text(name,650,y+82,62,'start');text('take this when',650,y+140,42,'start',GREY);
  why.forEach((l,i)=>text(l,650,y+202+i*60,46,'start'));};
highlight(640,322,150,76);
card(300,'ELT',['raw data is allowed in, and the','warehouse is strong enough.']);mini(300,0,150);text('start here',1400,372,46,'end');
card(665,'small T, then ELT',['something is private, too big,','or in a strange format.']);mini(665,85,150);
card(1030,'ETL',['only checked data is allowed in,','or the warehouse is too weak.']);mini(1030,0,0);text('T',175,1030+247,150);
const gy=1880,s=0.56,head=gy-790*s;
person(260,gy,{s,look:1,mood:'happy'});
cBubble('not sure? keep the raw rows somewhere. rules change.',810,1610,{to:[312,head+75],size:50,maxW:560});
cLabel('an',310,gy-190*s);
signature();
