// size: 1500x2000
// out: comics/timestamps/images/1-05-utc-and-offset.png
// kit: tools/comic-kit.js
// kit: comics/timestamps/kit.js
// Reader gets: UTC is the clock everybody agrees on, and an offset says how far a local clock is from it. 10:30+07 and 03:30Z are the same moment.
cCaption('people want a date. so write the offset:\nhow far the clock is from UTC.',140,{size:62,maxW:1400});
const paper=(x,from,day,time,off,op)=>{rect(x,330,630,560,{strokeWidth:3.2});text(from,x+315,400,48,'middle',GREY);
  text(day,x+45,510,56,'start');text(time,x+395,510,72,'end');text(off,x+585,510,72,'end');
  text(op,x+45,630,56,'start');line(x+45,670,x+585,670,{strokeWidth:4});
  text('4 jan',x+45,790,56,'start');text('03:30',x+395,790,72,'end');text('Z',x+585,790,72,'end');};
highlight(285,722,395,92);
paper(80,'Hanoi','4 jan','10:30','+07','take 7 hours away');paper(790,'New York','3 jan','22:30','-05','add 5 hours');
line(120,1230,1380,1230,{strokeWidth:4});text('time',1380,1290,42,'end',GREY);
arrow([[395,905],[480,1030],[660,1150],[735,1215]],{strokeWidth:3});arrow([[1105,905],[1020,1030],[840,1150],[765,1215]],{strokeWidth:3});
tsPin(750,1230,1.45);
text('one moment',750,1293,52);
text('Z means +00: the clock is UTC',750,1348,42,'middle',GREY);
const gy=1805,s=0.55,head=gy-790*s;
person(140,gy,{s,look:1,mood:'unsure'});person(1330,gy,{s,look:-1,mood:'happy'});
cBubble('a plus, and you take 7 away?',565,1500,{to:[188,head+55],size:48,maxW:380});
cBubble('+07 is ahead of UTC.\nso i go back 7 hours.',850,1765,{to:[1285,head+85],size:46,maxW:560});
text('hoa, marketing',60,1868,46,'start');text('an',1330,1868,46);
signature();
