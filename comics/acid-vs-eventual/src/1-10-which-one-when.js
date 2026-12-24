// size: 1500x2000
// out: comics/acid-vs-eventual/images/1-10-which-one-when.png
// kit: tools/comic-kit.js
// kit: comics/acid-vs-eventual/kit.js
// Reader gets: money, stock and seats: ACID on the main database. counts, feeds and reports: a copy that catches up. many apps use both.
cCaption('ask one question:\nwhat does a wrong answer cost?',130,{size:66,maxW:1300});
highlight(672,336,190,78);
[[290,'ACID','on the main database',['a wrong answer costs money','or breaks a promise.'],'payments, stock, seats, bookings'],
 [800,'eventual consistency','on a copy',['many people read it, and','a moment late is fine.'],'view counts, feeds, search, reports']].forEach(([y,n,sub,why,ex],i)=>{
  rect(60,y,1380,470,{strokeWidth:3.4});cyl(110,y+50,460,370,{strokeWidth:3.4});
  if(!i)night(250,y+180,180,170,'9','booked',{day:62,size:46});
  else{rect(150,y+190,140,140,{stroke:GREY,strokeWidth:2.2,strokeLineDash:[12,10]});text('9',220,y+252,50,'middle',GREY);text('free',220,y+308,42,'middle',GREY);
    arrow([[302,y+262],[330,y+258],[362,y+262]],{strokeWidth:2.6});night(372,y+185,170,150,'9','booked',{day:50,size:40});}
  text(n,690,y+103,i?68:70,'start');text(sub,690,y+165,46,'start');
  text('take this when',690,y+235,42,'start',GREY);lines(why,690,y+297,50,62);text(ex,690,y+425,42,'start');});
const gy=1880,s=0.6,head=gy-790*s;
person(250,gy,{s,look:1,mood:'happy'});cLabel('an',250+75*s,gy-190*s);
cBubble('many apps use both. bookings go to the main database, view counts come from a copy.',860,1560,{to:[300,head+45],size:50,maxW:700});
signature();
