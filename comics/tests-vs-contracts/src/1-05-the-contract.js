// size: 1500x2000
// out: comics/tests-vs-contracts/images/1-05-the-contract.png
// kit: tools/comic-kit.js
// kit: comics/tests-vs-contracts/kit.js
// Reader gets: a data contract is a page that the producer and the consumer of the data agree on: columns, types, meaning, owner, and how a change is announced.
cCaption('so they write one page together,\nbefore the next change.',150,{size:66});
const px=205,py=330,pw=1090,ph=1290;
kPaper(px,py,pw,ph);
const gy=1800,s=0.8;
person(110,gy,{s,pose:'point',mood:'happy',look:1,to:[270,1330]});
kLeft(1390,gy,{s,pose:'point',mood:'happy',look:1,to:[1230,1330]});
text('data contract: bookings',270,440,62,'start');text('from the app to the warehouse',270,510,46,'start',GREY);
const cx=[270,556,790];
['column','type','meaning'].forEach((t,i)=>text(t,cx[i],620,44,'start',GREY));line(255,645,1245,645,{strokeWidth:2.6});
[['id','bigint','one number per booking'],['listing_id','bigint','the home'],['created_at','timestamp','when it was booked'],
 ['amount_vnd','bigint','the whole stay, in VND']].forEach((r,j)=>r.forEach((t,i)=>text(t,cx[i],715+j*74,[46,42,40][i],'start')));
line(255,985,1245,985,{strokeWidth:2.6});
text('owner',270,1070,46,'start',GREY);text('tuan',556,1070,48,'start');
highlight(538,1108,508,205);
text('a change',270,1160,46,'start',GREY);
lines(['tell an first.','keep the old column','until an stops using it.'],556,1160,48,64);
text('agreed by',270,1450,46,'start',GREY);
[['tuan',556],['an',900]].forEach(([n,x])=>{text(n,x+100,1440,60);line(x,1465,x+230,1465,{strokeWidth:2.6});});
text('often a small text file, kept with the code',W/2,1575,40,'middle',GREY);
text('tuan sends',330,1720,46);text('the data',330,1775,46);text('an uses',1185,1720,46);text('the data',1185,1775,46);
lines(['bigint: a whole number','timestamp: a date and a time'],W/2,1720,40,54,'middle',GREY);
signature();
