// size: 1500x2000
// out: comics/ingestion/images/4-10-the-whole-run.png
// kit: tools/comic-kit.js
// Reader gets: the whole pipeline is six steps in a safe order, and running it again changes nothing.
cCaption('an writes the whole run by hand once more, to know every step.',110,{size:60,maxW:1200});
rect(60,220,1380,550);
['1  read the watermark','2  go back 3 hours','3  fetch changed bookings, then all ids','4  no ids? stop'].forEach((l,i)=>text(l,110,282+i*62,42,'start'));
// envelope around step 5: these belong to one transaction
rect(90,515,1320,170,{strokeWidth:2.4}); curve([[90,515],[750,560],[1410,515]],{strokeWidth:1.8,stroke:GREY});
text('5  upsert, mark deleted, save the watermark',110,610,42,'start');
text('upsert = merge by key',120,665,38,'start',GREY);
text('one transaction',1380,665,38,'end',GREY);
text('6  close the connection',110,740,42,'start');
const y=frame(60,790,1380,350,'terminal','day 1, 2, 3, and 3 again');
highlight(95,y+205,700,56);
lines(["{'fetched': 500, 'total': 500, 'deleted': 0}","{'fetched': 68, 'total': 540, 'deleted': 0}","{'fetched': 56, 'total': 570, 'deleted': 3}","{'fetched': 7, 'total': 570, 'deleted': 3}"],110,y+55,40,62);
const gy=1900,s=0.45,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
person(1270,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('how many bookings on the 12th?',420,1325,{to:[235,head],size:46,maxW:400});
cBubble('30. it was loaded before you got up.',1060,1320,{to:[1250,head],size:46,maxW:400});
cLabel('linh',230+65*s,gy-380*s);
cLabel('an',1270-65*s,gy-380*s,{side:'left'});
signature();
