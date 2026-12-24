// size: 1500x2000
// out: comics/etl-vs-elt/images/1-01-same-letters.png
// kit: tools/comic-kit.js
// Reader gets: ETL and ELT are both extract, transform and load. The argument is where the T happens: before the load, or after it.
// a wall edge at x with an open door: the gap goes from y to y+h, the leaf swings to the left
const openDoor=(x,y,h,w=90)=>{rect(x-9,y,18,h,{stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0});
  add(rc.polygon([[x,y],[x-w,y+34],[x-w,y+h+34],[x,y+h]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3})));ell(x-w+18,y+h*0.55,14,18,{strokeWidth:2.6});};

const card=(l,name,sub,x,y,w,h,hl)=>{rect(x,y,w,h,{fill:'#fff',fillStyle:'solid'});if(hl)highlight(x+12,y+10,86,92);text(l,x+26,y+92,92,'start');text(name,x+w-22,y+80,44,'end');
  sub.forEach((t,i)=>text(t,x+w/2,y+150+i*50,40));};
const gap=(x,y,w,h)=>{rect(x,y,w,h,{strokeLineDash:[16,14],strokeWidth:3,stroke:GREY,roughness:0.8});text('?',x+w/2,y+h/2+36,110,'middle',GREY);};
cCaption('linh wants the bookings in a warehouse. tuan and an have two plans.',130,{size:60,maxW:1200});
text('the warehouse: a database for questions',1075,300,38,'middle',GREY);
cyl(710,320,740,570);
card('E','extract',['take the rows','out of the app'],40,510,310,230);
gap(385,510,185,230);
openDoor(710,505,250,100);
card('L','load',['put them in','the warehouse'],755,510,310,230);
gap(1140,510,185,230);
card('T','transform',['clean, change'],560,905,380,180,true);
arrow([[600,895],[505,840],[480,765]],{strokeWidth:3});
arrow([[950,985],[1150,905],[1228,765]],{strokeWidth:3});
const gy=1800,s=0.54,head=gy-790*s;
person(205,gy,{s,look:1,mood:'neutral'});person(750,gy,{s:0.48,look:0,mood:'unsure'});person(1295,gy,{s,look:-1,mood:'neutral'});
cBubble('ETL:\nT before L.',250,1160,{to:[205,head-8],size:46,maxW:400});
cBubble('ELT:\nT after L.',1255,1160,{to:[1295,head-8],size:46,maxW:400});
cBubble('same three steps. does it matter?',750,1222,{to:[750,gy-800*0.48],size:44,maxW:400});
text('tuan, engineer',215,1862,42);text('linh, founder',750,1862,42);text('an, analyst',1290,1862,42);
signature();
