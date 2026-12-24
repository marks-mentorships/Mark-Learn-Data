// size: 1500x2000
// out: comics/four-data-jobs/images/1-02-booking-44.png
// kit: tools/comic-kit.js
// kit: comics/four-data-jobs/kit.js
// Reader gets: every data job starts from a record that the app writes. Booking 44 is one row, and each of the four jobs asks another question about it.
cCaption('all four jobs start with the same row.\nthe app writes it when a guest books.',140,{size:62});
// the row as a card, one field per line
const cx0=430,cy0=440,rowH=196;
text('bookings, one row',cx0+6,cy0-24,46,'start');
highlight(cx0+8,cy0+8,484,rowH-20);
rect(cx0,cy0,500,rowH*5+80,{strokeWidth:3.8});
[['id','44'],['created_at','2020-01-04 10:30'],['state','checked_out'],['amount_vnd','1,500,000'],['user_id','5']].forEach(([k,v],i)=>{const y=cy0+i*rowH;
  text(k,cx0+30,y+62,42,'start',GREY);text(v,cx0+30,y+142,i?56:84,'start');line(cx0,y+rowH,cx0+500,y+rowH,{strokeWidth:2,stroke:GREY});});
text('...',cx0+250,cy0+rowH*5+48,48,'middle',GREY);
[['who brings the','new rows in,','every night?'],['who writes down','which states','are revenue?'],['who adds it up','and says what','it means?'],['who can tell','if guest 5','will be back?']].forEach((q,i)=>{const y=cy0+(i+1)*rowH+98;
  line(945,y,1025,y,{strokeWidth:3});lines(q,1050,y-38,46,56);});
const gy=1130,s=0.68,head=gy-790*s;
person(190,gy,{s,mood:'happy',look:1});
rect(208,868,52,86,{fill:'#fff',fillStyle:'solid',strokeWidth:3});line(224,940,244,940,{strokeWidth:3});
cBubble('booked!',215,402,{to:[193,head-6],size:54,maxW:300});
text('Jia Koh, a guest',205,1195,42);text('user 5',205,1250,42,'middle',GREY);
arrow([[275,915],[340,880],[418,800]],{strokeWidth:3.4});
text('later the app changes the state: confirmed, checked_in,',W/2,1660,42,'middle',GREY);
text('checked_out. it is still the same row.',W/2,1716,42,'middle',GREY);
text('vnd: vietnamese dong. revenue: the money we earn.',W/2,1800,42,'middle',GREY);
signature();
