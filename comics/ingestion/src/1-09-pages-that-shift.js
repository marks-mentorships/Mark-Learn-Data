// size: 1500x2000
// out: comics/ingestion/images/1-09-pages-that-shift.png
// kit: tools/comic-kit.js
// Reader gets: page numbers shift when a new row arrives while you read, but a page cursor is a bookmark that stays in place.
cCaption('500 bookings come in pages. and the list moves while an reads it.',140,{size:60,maxW:1200});
text('page numbers, newest first',60,330,48,'start');
const stack=(x,y,title,rows)=>{rect(x,y,300,260,{strokeWidth:2.8});text(title,x+150,y+300,40,'middle',GREY);rows.forEach((r,i)=>text(r,x+150,y+65+i*75,46));};
stack(110,430,'page 1',['500','...','451']);
stack(880,430,'page 2',['451','450','...']);
rect(560,350,130,70,{strokeWidth:2.4}); text('501',625,400,46);
arrow([[555,385],[470,370],[330,420]]);
line(310,620,958,487,{strokeWidth:2.4,roughness:1});
text('again!',640,515,46);
ell(1030,480,150,80,{stroke:BLUE,strokeWidth:3.6});
text('page cursor, oldest change first',60,820,48,'start');
rect(110,880,500,190,{strokeWidth:2.8}); text('page 1',360,955,44); text('oldest changes',360,1020,40,'middle',GREY);
rect(890,880,500,190,{strokeWidth:2.8}); text('page 2',1140,955,44); text('goes on right after it',1140,1020,40,'middle',GREY);
highlight(605,1100,290,62);
add(rc.polygon([[710,850],[790,850],[790,1085],[750,1045],[710,1085]],O({strokeWidth:3})));
text('next_cursor',750,1145,44); text('after this row',750,1200,40,'middle',GREY);
lines(['send next_cursor back unchanged.','stop when it is null.'],1080,1270,42,55,'middle',GREY);
const gy=1890,s=0.5,head=gy-790*s;
person(330,gy,{s,pose:'point',mood:'happy',look:1,to:[500,1440]});
cBubble('a bookmark doesn\u2019t care who joins the front of the line.',1010,1665,{to:[430,1625],size:46,maxW:540});
cLabel('an',330-65*s,gy-380*s,{side:'left'});
signature();
