// size: 1500x2000
// out: comics/capstone/images/3-05-the-day-it-was-paid.png
// kit: tools/comic-kit.js
// Reader gets: revenue belongs to the day the guest paid, and a refund takes it off that same day, so an old day can go down.
cCaption('booking 31 was paid on 5 january and refunded on 6 january',140,{size:60,maxW:1100});
text('booking 44',80,370,46,'start');
line(330,420,1400,420,{strokeWidth:3.6});[450,950].forEach(x=>line(x,398,x,442,{strokeWidth:5}));
text('4 jan: booked',450,495,44);text('5 jan: paid',950,495,44);
text('revenue counts here',950,300,44);arrow([[950,320],[954,350],[950,388]],{stroke:BLUE,strokeWidth:4});
highlight(1040,845,280,82);
[[60,'loaded through the 5th','550.52','4 paid bookings'],[920,'loaded through the 6th','502.52','3 paid bookings']].forEach(([x,when,v,n])=>{
  rect(x,590,520,510);text('Hanoi, 5 january',x+260,665,48);line(x+30,695,x+490,695);
  text(when,x+260,765,40,'middle',GREY);text(v,x+260,908,72);text(n,x+260,1010,44);});
rect(620,750,260,230,{fill:'#fff',fillStyle:'solid'});lines(['booking 31','refunded,','48.00'],750,815,44,62,'middle');
const gy=1880,s=0.5,head=gy-790*s;
person(270,gy,{s,mood:'unsure',look:1});person(1100,gy,{s,mood:'happy',look:-1});
text('hoa',270,gy+75,46);text('an',1100,gy+75,46);
cBubble('yesterday this said 550.',360,1270,{to:[272,head],size:46,maxW:400});
cBubble('a guest got 48 back.\neach was right on its day.',1070,1290,{to:[1098,head],size:42,maxW:600});
signature();
