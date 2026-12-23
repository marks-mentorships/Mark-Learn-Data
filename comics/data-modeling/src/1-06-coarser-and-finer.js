// size: 1500x2000
// out: comics/data-modeling/images/1-06-coarser-and-finer.png
// kit: tools/comic-kit.js
// Reader gets: you can add rows up to a coarser grain or split them to a finer one, but you cannot get lost detail back from a total.
cCaption('you can change the grain. up is easy. down needs a rule.',150,{size:62,maxW:1100});
rect(270,390,740,110);text('listing 8: 36 bookings, 76,100,000',640,462,46);
text('one row per listing, coarser: GROUP BY',640,558,42);text('all states',640,610,40,'middle',GREY);
arrow([[640,735],[636,690],[640,640]],{strokeWidth:4});
rect(240,750,800,110,{strokeWidth:3.6});text('booking 43: 5 nights, 3,000,000',640,822,46);
text('one row per booking',640,915,42);
arrow([[640,945],[644,990],[640,1035]],{strokeWidth:4});
['2020-01-13','2020-01-14','2020-01-15','2020-01-16','2020-01-17'].forEach((d,i)=>{const y=1055+i*70;
  rect(330,y,580,70,{strokeWidth:2.6});text(d,360,y+48,40,'start');text('600,000',880,y+48,40,'end');});
curve([[935,1060],[970,1085],[968,1200],[995,1230],[968,1260],[970,1375],[935,1400]],{strokeWidth:3});
highlight(1015,1195,330,72);text('still 3,000,000',1030,1245,46,'start');
text('one row per night, finer: split the amount',620,1465,42);
const gy=1890,s=0.5,head=gy-790*s;
person(1240,gy,{s,mood:'happy',look:-1});
cBubble('from the total alone, i can never get the single bookings back.',600,1690,{to:[1180,head+40],size:46,maxW:540});
cLabel('an',1240+75*s,gy-200*s);
signature();
