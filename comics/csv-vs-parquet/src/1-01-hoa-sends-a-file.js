// size: 1500x2000
// out: comics/csv-vs-parquet/images/1-01-hoa-sends-a-file.png
// kit: tools/comic-kit.js
// Reader gets: a CSV is plain text: one line per booking, and a comma between the values. Any editor opens it, and a person can read it with bare eyes.
cCaption('hoa sends the bookings as a CSV. an can read it with bare eyes.',150,{size:64,maxW:1200});
highlight(52,764,1325,58);
const c=frame(40,320,1420,650,'editor','bookings.csv, 400 bookings');
lines(['id,user_id,listing_id,created_at,check_in,nights,adults,','children,babies,platform,state,amount_vnd'],66,c+62,40,56,'start',GREY);
['41,11,20,2019-12-31 08:06:00,2020-01-06,4,2,0,0,ios,cancelled,5400000','42,21,8,2019-12-31 16:24:00,2020-01-05,5,3,0,0,web,checked_out,3000000',
 '43,12,8,2020-01-04 09:12:00,2020-01-13,5,2,0,0,web,checked_out,3000000','44,5,2,2020-01-04 10:30:00,2020-01-14,1,2,0,0,web,checked_out,1500000',
 '45,9,8,2020-01-08 17:47:00,2020-01-31,3,2,1,0,ios,cancelled,1800000','46,28,21,2020-01-09 09:13:00,2020-02-13,6,2,1,0,web,checked_out,6600000']
 .forEach((l,i)=>text(l,66,c+202+i*68,40,'start'));
const gy=1802,s=0.52,head=gy-790*s;
person(265,gy,{s,look:1,mood:'happy'});person(750,gy,{s,look:0,mood:'happy'});person(1235,gy,{s,look:-1,pose:'think'});
cBubble('i can open\nit anywhere.',265,1150,{to:[265,head-8],size:46});
cBubble('no special\ntool needed.',750,1150,{to:[750,head-8],size:46});
cBubble('i get one a\nnight. keep\nall as CSV?',1235,1150,{to:[1235,head-6],size:46});
text('hoa, marketing',265,1865,44);text('an, analyst',750,1865,44);text('tuan, engineer',1235,1865,44);
signature();
