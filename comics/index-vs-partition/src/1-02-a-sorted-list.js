// size: 1500x2000
// out: comics/index-vs-partition/images/1-02-a-sorted-list.png
// kit: tools/comic-kit.js
// kit: comics/index-vs-partition/kit.js
// Reader gets: an index is a second, sorted list (a B-tree) that points to the rows, like the word list at the back of a book.
cCaption('an index is a second list.\nit is sorted, and it points to the rows.',150,{size:64,maxW:1440});
const lx=90,tx=640,ty=440,rh=88;
const idx=[[5,44],[9,45],[12,43],[12,52],[24,50],[27,47],[28,46],[34,48],[34,49],[38,51]];
const rows=[[43,12,'jan 4','3,000,000'],[44,5,'jan 4','1,500,000'],[45,9,'jan 8','1,800,000'],[46,28,'jan 9','6,600,000'],[47,27,'jan 9','2,400,000'],
 [48,34,'jan 9','2,800,000'],[49,34,'jan 10','3,600,000'],[50,24,'jan 11','8,400,000'],[51,38,'jan 13','3,900,000'],[52,12,'jan 13','1,200,000']];
text('the index on user_id',lx,ty-35,44,'start');text('bookings',tx,ty-35,44,'start');
highlight(lx+8,ty+rh*3+6,364,rh*2-12);
const Y=i=>ty+rh*(i+1)+rh/2+15;
rect(lx,ty,380,rh*11,{strokeWidth:3});line(lx,ty+rh,lx+380,ty+rh,{strokeWidth:2.4});
text('user_id',lx+190,ty+rh/2+15,42,'end',GREY);text('row',lx+340,ty+rh/2+15,42,'end',GREY);
idx.forEach(([u,r],i)=>{const on=u===12,c=on?INK:GREY;text(String(u),lx+190,Y(i),46,'end',c);text(String(r),lx+340,Y(i),46,'end',c);});
rect(tx,ty,800,rh*11,{strokeWidth:3});line(tx,ty+rh,tx+800,ty+rh,{strokeWidth:2.4});
[['id',140,'end'],['user_id',420,'end'],['amount_vnd',760,'end']].forEach(([h,x,a])=>text(h,tx+x,ty+rh/2+15,42,a,GREY));
rows.forEach((r,i)=>{const c=r[1]===12?INK:GREY;text(String(r[0]),tx+140,Y(i),46,'end',c);text(String(r[1]),tx+420,Y(i),46,'end',c);text(r[3],tx+760,Y(i),46,'end',c);});
arrow([[475,Y(2)-15],[530,Y(2)-40],[565,Y(0)+5],[600,Y(0)-14],[632,Y(0)-14]],{strokeWidth:4});
arrow([[475,Y(3)-15],[530,Y(3)+20],[560,Y(9)-60],[600,Y(9)-14],[632,Y(9)-14]],{strokeWidth:4});
text('its usual shape: a B-tree',90,1465,38,'start',GREY);
text('10 of our 400 bookings, in the order they came',1440,1465,38,'end',GREY);
const gy=1920,s=0.52,head=gy-790*s;
person(200,gy,{s,mood:'happy',look:1});cLabel('an',245,1760);
cBubble('like the last pages of a book: look up the word, go to the page.',750,1680,{to:[235,head+15],size:48,maxW:560});
signature();
