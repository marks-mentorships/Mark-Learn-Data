// size: 1500x2000
// out: comics/dashboards/images/2-05-where-not-why.png
// kit: tools/comic-kit.js
// Reader gets: a tree shows where a number moved, not why; the why comes from people and other data.
cCaption('the tree found the place. it cannot tell the reason.',150,{size:62,maxW:1200});
rect(80,330,420,330,{strokeWidth:3});line(220,330,235,660,{strokeWidth:1.4,stroke:GREY});line(360,330,350,660,{strokeWidth:1.4,stroke:GREY});
curve([[110,600],[180,520],[260,560],[300,470]],{strokeWidth:2.4,stroke:GREY});
line(285,420,355,490,{strokeWidth:7});line(355,420,285,490,{strokeWidth:7});
text('social, february',290,720,44);
[['social',570],['visits',1100],['paid bookings',1420]].forEach(([n,x],i)=>text(n,x,390,38,i?'end':'start',GREY));
line(560,415,1430,415,{strokeWidth:2.4,roughness:0.6});
highlight(1335,540,95,62);
[['january','24,387','794'],['february','22,657','294']].forEach(([m,v,b],i)=>{const y=495+i*95;text(m,570,y,46,'start');text(v,1100,y,46,'end');text(b,1420,y,46,'end');});
text('what the tree knows',80,840,46,'start');text('what to ask next',830,840,46,'start');
line(80,862,700,862,{strokeWidth:2.4});line(830,862,1420,862,{strokeWidth:2.4});line(765,810,765,1090,{strokeWidth:2,stroke:GREY});
lines(['where: social','when: february','what: visitors came,','few booked'],80,935,42,64);
lines(['did the ads change?','did the page change?','did payments fail?'],830,935,42,64);
const gy=1890,s=0.52,head=gy-790*s;
person(150,gy,{s,mood:'neutral',look:1});
person(750,gy,{s,mood:'neutral',look:-1});
person(1150,gy,{s,pose:'think',mood:'neutral',look:-1});
cBubble('so why did it happen?',350,1300,{to:[170,head],size:46,maxW:320});
cBubble('the data says where. now we ask people.',930,1270,{to:[760,head],size:46,maxW:440});
text('linh',150,1950,44);text('an',750,1950,44);text('hoa',1150,1950,44,'middle');
signature();
