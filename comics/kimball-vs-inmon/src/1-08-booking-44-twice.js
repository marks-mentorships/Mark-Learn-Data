// size: 1500x2000
// out: comics/kimball-vs-inmon/images/1-08-booking-44-twice.png
// kit: tools/comic-kit.js
// Reader gets: the normal form of the central warehouse spreads one question over four tables, so people usually ask a mart made from it; a star needs two tables, and both plans give the same answer. Inmon keeps the detail rows in the central warehouse, Kimball in the star.
// slip(x,y,w,name,cells): table name on top, a line, one row; cells = [[text,dx,anchor]]
const slip=(x,y,w,name,cells)=>{rect(x,y,w,130,{strokeWidth:3});line(x,y+62,x+w,y+62,{strokeWidth:2.4});text(name,x+18,y+42,40,'start',GREY);
  cells.forEach(([t,dx,a])=>text(t,x+dx,y+109,40,a||'start'));};
const dn=(x,y1,y2,o={})=>arrow([[x,y1],[x+4,(y1+y2)/2],[x,y2]],{strokeWidth:3.2,...o});
cCaption('what did homes in Vietnam earn? follow booking 44 in both plans.',130,{size:60,maxW:1150});
text('Inmon: central warehouse',340,325,46);text('Kimball: a star',1080,325,46);
slip(40,365,600,'bookings',[['44',18],['listing 2',150],['1,500,000',582,'end']]);
slip(40,555,600,'listings',[['2',18],['Lake View Studio',110],['city 1',582,'end']]);
slip(40,745,600,'cities',[['1',18],['Hanoi',110],['VN',582,'end']]);
slip(40,935,600,'countries',[['VN',18],['Vietnam',110]]);
[495,685,875].forEach(y=>dn(330,y+5,y+56));
slip(700,365,760,'fct_bookings',[['44',18],['listing 2',150],['1,500,000',742,'end']]);
slip(700,555,760,'dim_listing',[['2',18],['Lake View Studio',80],['Hanoi',455],['Vietnam',742,'end']]);
dn(1080,500,551);
text('4 tables',300,1140,48,'end');text('2 tables',1165,860,48,'start');
dn(330,1072,1188);rect(180,1195,210,90,{strokeWidth:3.2});text('a mart',285,1255,48);arrow([[398,1238],[430,1234],[472,1237]],{strokeWidth:3.2});
arrow([[1080,690],[1155,970],[1032,1225]],{strokeWidth:3.2});
highlight(500,1190,500,90);rect(480,1165,540,140,{strokeWidth:3.4});text('968,100,000 VND',750,1253,60);
text('finished stays, the same in both',750,1348,38,'middle',GREY);
const gy=1880,s=0.52,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});
person(1290,gy,{s,mood:'happy',look:-1});
cBubble('i write the long one\nonce, to make the marts.',690,1500,{to:[222,head+55],size:44,maxW:800});
cBubble('i keep every booking\nin the short one.',840,1755,{to:[1235,head+70],size:44,maxW:800});
cLabel('tuan',170+75*s,gy-200*s);cLabel('an',1290+75*s,gy-200*s);
signature();
