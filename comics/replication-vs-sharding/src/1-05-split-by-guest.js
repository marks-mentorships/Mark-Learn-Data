// size: 1500x2000
// out: comics/replication-vs-sharding/images/1-05-split-by-guest.png
// kit: tools/comic-kit.js
// kit: comics/replication-vs-sharding/kit.js
// Reader gets: sharding splits the rows over several machines. With user_id % 4, four machines hold 90, 88, 97 and 116 bookings. Nine more bookings have no guest, so they need a rule of their own. Each part is a shard.
cCaption('so split it. each guest has one page,\nand each page goes to one machine.',150,{size:64,maxW:1300});
// the page of guest 5 on its way to machine 1
line(90,390,420,390,{strokeWidth:3});line(420,390,420,700,{strokeWidth:3});line(90,700,420,700,{strokeWidth:3});
text('guest 5',265,436,46);line(110,464,400,464,{strokeWidth:2});
text('booking',240,508,38,'end',GREY);text('home',375,508,38,'end',GREY);
[[11,4],[44,2],[148,3]].forEach(([b,h],i)=>{text(String(b),240,556+i*42,40,'end');text(String(h),375,556+i*42,40,'end');});
text('...',375,676,40,'end',GREY);
line(90,375,90,712,{strokeWidth:2.6,strokeLineDash:[16,12],disableMultiStroke:true});rvScissors(90,735,0.65,0);
text('5 % 4 = 1',500,470,88,'start');
text('we have 4 machines',930,465,48,'start');
text('% is what is left after dividing: 5 = 4 + 1',500,545,42,'start',GREY);
arrow([[440,600],[570,640],[595,790]],{strokeWidth:3.4,stroke:BLUE});
text('so guest 5 goes to machine 1',650,672,48,'start');
[[90,'4, 8 ...'],[88,'1, 5 ...'],[97,'2, 6 ...'],[116,'3, 7 ...']].forEach(([n,g],i)=>{const x=70+i*350;
  const y=rvBook(x,830,305,500,{title:'machine '+i,size:46});
  text('guests '+g,x+160,y+44,38,'middle',GREY);
  rvMarks(x+34,y+69,n,{cols:10,h:17,gy:12});
  text(n+' bookings',x+155,1405,46);});
// the nine without a guest
rvMarks(90,1510,9,{cols:3,w:44,h:26,gx:14,gy:16});
lines(['9 have no guest.','they need a rule,','like "to machine 0".'],278,1530,42,60);
highlight(80,1712,602,72);
text('each part is called a shard',100,1765,46,'start');
text('one box is one booking',90,1850,40,'start',GREY);
const gy=1890,s=0.56;
person(1330,gy,{s,look:-1,mood:'happy'});cLabel('tuan',1290,gy-55,{side:'left'});
cBubble('40 changes?\neach machine writes\nabout 10.',960,1610,{to:[1285,gy-760*s],size:44,maxW:470});
signature();
