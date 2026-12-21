// size: 1500x2000
// out: comics/analytics-stack/images/1-04-one-booking.png
// kit: tools/comic-kit.js
// Reader gets: one click on book travels front end, back end, app db and becomes row 44 in bookings.
cCaption('one click, end to end:\nuser 5 books listing 2.',170,{size:64});
// 1 front end
frame(60,320,360,280,'browser');
text('user 5',240,450,40,'middle',GREY);text('listing 2',240,510,48);
rect(170,530,140,56,{strokeWidth:2.6});text('book',240,570,42);
arrow([[430,455],[515,440],[600,460]]);text('POST',515,370,38);text('/bookings',515,410,38);
arrow([[600,545],[515,562],[430,545]]);text('booked!',515,612,40);
// 2 back end
rect(610,320,830,280);
lines(['is listing 2 free? yes','insert into bookings','  (user_id, listing_id)','values (5, 2)'],645,385,40,58);
text('1  front end',240,675,50);text('you click book',240,722,38,'middle',GREY);
text('2  back end',900,675,50);text('checks, then writes',900,722,38,'middle',GREY);
// 3 app db: the bookings table
text('3  app db',300,800,50,'start');text('keeps the row',545,800,38,'start',GREY);
const tx=[300,410,610,840,1140],ty=[825,885,945,1010,1075];
highlight(290,1010,860,65);
rect(300,825,840,250);
line(300,885,1140,885,{strokeWidth:2.6});line(300,945,1140,945,{strokeWidth:1.6,stroke:GREY});line(300,1010,1140,1010,{strokeWidth:1.6,stroke:GREY});
tx.slice(1,4).forEach(x=>line(x,825,x,1075,{strokeWidth:2}));
['id','user_id','listing_id','created_at'].forEach((h,i)=>text(h,(tx[i]+tx[i+1])/2,867,40));
[0,1,2].forEach(i=>ell(355,903+i*14,6,6,{fill:INK,fillStyle:'solid',strokeWidth:1}));
[['43','12','8','2020-01-04',990],['44','5','2','2020-01-04',1055]].forEach(r=>[0,1,2,3].forEach(i=>text(r[i],(tx[i]+tx[i+1])/2,r[4],42)));
arrow([[1330,612],[1350,900],[1158,1045]],{stroke:BLUE,strokeWidth:3.4});
text('new row',282,1055,40,'end',GREY);
// people
const gy=1890,s=0.58,head=gy-790*s;
person(320,gy,{s,pose:'think',mood:'happy',look:1});
person(1200,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('that\u2019s row 44. every click becomes a row like this.',820,1235,{to:[1190,head],size:46,maxW:640});
cLabel('an',320-70*s,gy-380*s,{side:'left'});
cLabel('tuan',1200+70*s,gy-380*s);
signature();
