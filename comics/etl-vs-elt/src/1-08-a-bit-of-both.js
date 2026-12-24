// size: 1500x2000
// out: comics/etl-vs-elt/images/1-08-a-bit-of-both.png
// kit: tools/comic-kit.js
// Reader gets: many teams do a small T before the load and the big T after it. Some call this ETLT.
// a wall edge at x with an open door: the gap goes from y to y+h, the leaf swings to the left
const openDoor=(x,y,h,w=90)=>{rect(x-9,y,18,h,{stroke:'none',fill:'#fff',fillStyle:'solid',roughness:0});
  add(rc.polygon([[x,y],[x-w,y+34],[x-w,y+h+34],[x,y+h]],O({fill:'#fff',fillStyle:'solid',strokeWidth:3})));ell(x-w+18,y+h*0.55,14,18,{strokeWidth:2.6});};

cCaption('so many teams do both: a small T before the door, a big T behind it.',140,{size:62,maxW:1200});
text('E',130,900,230);text('T',395,900,130);text('L',760,900,230);
highlight(962,525,436,398);
text('some call this ETLT',1180,480,44,'middle',GREY);
text('T',1180,905,640);
line(600,330,600,1270,{strokeWidth:4.5});
openDoor(600,650,280,100);
text('before the load',300,390,44,'middle',GREY);text('after the load',800,390,44,'middle',GREY);
line(330,935,460,935,{strokeWidth:2.8});line(990,960,1370,960,{strokeWidth:2.8});
text('extract',130,1000,42);
lines(['hide a column','split a text line','make a log smaller'],395,1060,42,58,'middle');
text('load',760,1000,42);
lines(['clean the names','join the tables','decide what counts'],1180,1030,48,64,'middle');
text('business rules wait until here',1050,1255,46);
const gy=1870,s=0.62,head=gy-790*s;
person(330,gy,{s,look:1,mood:'happy'});person(1190,gy,{s,look:-1,mood:'happy'});
cBubble('all 400 bookings\nstill go in.',775,1420,{to:[372,head+50],size:46,maxW:500});
cBubble('so i can still\nchange the rule.',725,1725,{to:[1140,head+100],size:46,maxW:500});
cLabel('tuan',285,gy-200*s,{side:'left'});cLabel('an',1240,gy-200*s);
signature();
