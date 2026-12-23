// size: 1500x2000
// out: comics/sql/images/4-09-let-it-skip.png
// kit: tools/comic-kit.js
// Reader gets: a plain range on the stored column lets the database skip whole blocks of rows; a test on text made from it does not.
cCaption('both queries find the 35 bookings of march.\non a big table, only one of them can skip.',130,{size:60,maxW:1420});
const block=(x,y,open,tag)=>{rect(x,y,200,230);
  if(open){line(x,y,x+35,y-45);line(x+35,y-45,x+235,y-45);line(x+235,y-45,x+200,y);
    for(let i=0;i<5;i++)line(x+28,y+40+i*40,x+172,y+40+i*40,{strokeWidth:2.4});}
  else{line(x,y+40,x+200,y+40,{strokeWidth:2.4});}
  if(tag)text(tag,x+100,y+(open?285:150),44);};
text("WHERE strftime(created_at, '%Y-%m') = '2020-03'",80,350,40,'start');
text('a big table, in blocks',80,420,38,'start',GREY);
[0,1,2,3].forEach(i=>block(80+i*255,495,true));
lines(['turn every','date into text,','then test'],1130,560,40,52,'start',GREY);
lines(["WHERE created_at >= '2020-03-01'","  AND created_at < '2020-04-01'"],80,860,40,54);
highlight(590,1030,200,230);
['jan','feb','mar','apr'].forEach((m,i)=>block(80+i*255,1030,m=='mar',m));
lines(['each block','knows its','smallest and','largest date'],1130,1070,40,52,'start',GREY);
lines(['our 240 bookings fit in one block,','so here nothing is skipped'],W/2,1360,38,44,'middle',GREY);
const gy=1890,s=0.52,head=gy-790*s;
person(130,gy,{s,mood:'neutral',look:1});
person(1370,gy,{s,mood:'happy',look:-1});
cLabel('tuan',165,gy-220*s);
cLabel('an',1335,gy-220*s,{side:'left'});
cBubble('leave the column alone. compare it as it is.',580,1555,{to:[165,head],size:44,maxW:560});
cBubble('the same range that saved january 31.',890,1805,{to:[1330,head],size:44,maxW:520});
signature();
