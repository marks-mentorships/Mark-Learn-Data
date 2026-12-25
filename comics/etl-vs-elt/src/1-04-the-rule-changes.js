// size: 1500x2000
// out: comics/etl-vs-elt/images/1-04-the-rule-changes.png
// kit: tools/comic-kit.js
// Reader gets: a business rule can change. Finished stays are 993,750,000. With confirmed and checked-in stays, revenue is 1,102,400,000.
const yes=(x,y)=>{line(x-24,y,x-6,y+20,{strokeWidth:5});line(x-6,y+20,x+30,y-28,{strokeWidth:5});};
const no=(x,y)=>{line(x-14,y-14,x+14,y+14,{strokeWidth:3,stroke:GREY});line(x+14,y-14,x-14,y+14,{strokeWidth:3,stroke:GREY});};
cCaption('both plans give linh the same revenue. then linh changes the rule.',140,{size:62,maxW:1200});
rect(60,320,1380,900,{strokeWidth:3.4});
text('state',95,420,44,'start',GREY);text('bookings',600,420,44,'end',GREY);text('amount_vnd',930,420,44,'end',GREY);
text('old',1070,385,44,'middle',GREY);text('rule',1070,432,44,'middle',GREY);text('new',1300,385,44);text('rule',1300,432,44);
line(60,455,1440,455,{strokeWidth:2.6});
line(970,320,970,925,{strokeWidth:1.6,stroke:GREY});line(1175,320,1175,925,{strokeWidth:1.6,stroke:GREY});
[['checked_out',310,'993,750,000',1,1],['confirmed',27,'86,950,000',0,1],['checked_in',6,'21,700,000',0,1],['cancelled',50,'177,250,000',0,0],['pending',7,'26,450,000',0,0]].forEach(([a,b,c,o,n],i)=>{
  const y=525+i*88;text(a,95,y,50,'start');text(b,600,y,50,'end');text(c,930,y,50,'end');(o?yes:no)(1070,y-16);(n?yes:no)(1300,y-16);});
line(60,925,1440,925,{strokeWidth:2.6});
text('old rule',95,1020,54,'start',GREY);text('310 bookings',760,1020,54,'end',GREY);text('993,750,000',1395,1020,66,'end',GREY);
highlight(905,1078,505,100);
text('new rule',95,1150,54,'start');text('343 bookings',760,1150,54,'end');text('1,102,400,000',1395,1155,76,'end');
const gy=1860,s=0.74;
person(1180,gy,{s,look:-1,mood:'happy'});
cBubble('from now on, stays that\nare confirmed or\nchecked in count too.',590,1500,{to:[1125,gy-690*s],size:52,maxW:760});
cLabel('linh',1240,gy-200*s);
signature();
