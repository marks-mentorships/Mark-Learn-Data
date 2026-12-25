// size: 1500x2000
// out: comics/star-vs-one-big-table/images/1-07-two-kinds-of-rows.png
// kit: tools/comic-kit.js
// kit: comics/star-vs-one-big-table/kit.js
// Reader gets: grain is what one row means. Put bookings and payments into one table, and a booking with two payment rows counts its price twice (a fan-out). The star keeps one fact table per grain.
cCaption('then hoa wants the payments\nin the same table, too.',150,{size:64});
highlight(704,449,256,136);
obTab(85,385,'obt_bookings',[['booking_id',240,'end'],['title',375],['amount_vnd',265,'end'],['kind',195],['paid_vnd',235,'end']],[[328,'Train Street Flat','2,700,000','deposit','810,000'],[328,'Train Street Flat','2,700,000','balance','1,890,000']],{size:42,note:'one booking, two rows'});
text('deposit: the first part of the price. balance: the rest.',1390,637,38,'end',GREY);
// the sum of amount_vnd, to scale: 1,947.85 million = 1290 px
const m=0.662,x0=100;
text('add up amount_vnd for all 400 bookings:',x0,730,46,'start');
rect(x0,765,1306.1*m,100,{strokeWidth:3.2});text('right: 1,306,100,000 VND',x0+1306.1*m/2,830,50);
rect(x0,890,1306.1*m,100,{strokeWidth:3.2});rect(x0+1306.1*m,890,641.75*m,100,{strokeWidth:3.2,fill:'#111',fillStyle:'hachure',hachureGap:16,fillWeight:1.6});
text('wrong: 1,947,850,000 VND',x0+1306.1*m/2,955,50);
text('196 bookings have two payment rows, so their price counts twice.',x0+1947.85*m,1050,41,'end');
// the way out
line(100,1115,1390,1115,{strokeWidth:2,stroke:GREY});
text('in the star, each kind of row has its own table:',100,1185,46,'start');
obTab(100,1290,'fct_payments',[['booking_id',240,'end'],['kind',180],['paid_vnd',260,'end']],[[328,'deposit','810,000'],[328,'balance','1,890,000']],{size:42});
obTab(870,1290,'fct_bookings',[['booking_id',240,'end'],['amount_vnd',280,'end']],[[328,'2,700,000']],{size:42});
const gy=1830,s=0.46,head=gy-790*s;
person(1290,gy,{s,mood:'happy',look:-1});cLabel('an',1258,1795,{side:'left',size:46});
cBubble('one table, one grain.\ngrain: what one row stands for.',680,1710,{to:[1240,head+45],size:46,maxW:760});
signature();
