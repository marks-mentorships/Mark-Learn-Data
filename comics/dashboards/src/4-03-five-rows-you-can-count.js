// size: 1500x2000
// out: comics/dashboards/images/4-03-five-rows-you-can-count.png
// kit: tools/comic-kit.js
// Reader gets: test a metric on a tiny table where you know the answer by hand, and check that a broken rule fails.
const tick=(x,y)=>{line(x-24,y,x-6,y+20,{strokeWidth:5,roughness:0.8});line(x-6,y+20,x+30,y-26,{strokeWidth:5,roughness:0.8});};
const nope=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:5,roughness:0.8});line(x+22,y-22,x-22,y+22,{strokeWidth:5,roughness:0.8});};
cCaption('nobody can add up 38,305 bookings in their head. five are easy.',150,{size:62,maxW:1200});
rect(70,340,470,520);line(70,420,540,420,{strokeWidth:2.4});line(210,340,210,860,{strokeWidth:1.4,stroke:GREY});
text('id',180,393,40,'end',GREY);text('status',240,393,40,'start',GREY);
['paid','paid','pending','cancelled','paid'].forEach((s,i)=>{const y=490+i*85;text(String(i+1),180,y,44,'end');text(s,240,y,44,'start');if(s==='paid')tick(490,y-14);});
text('by hand: 3',305,940,52);
[[340,"status = 'paid'",'gives 3','1 passed',tick],[650,"status <> 'cancelled'",'gives 4','assert 4 == 3',nope]].forEach(([y,a,b,c,m],i)=>{
  rect(640,y,790,260);text(a,680,y+70,44,'start');text(b,680,y+150,48,'start');text(c,680,y+220,44,'start');m(1350,y+130);if(i)text('1 failed',1150,y+220,44,'start');});
text('a good test fails when you break the code on purpose',W/2,1010,42,'middle',GREY);
highlight(105,1148,700,70);
frame(70,1060,1360,190,'editor','test_count.py');text('assert paid_bookings(con) == 3',120,1198,46,'start');
frame(70,1290,1360,170,'terminal');text('$ python -m pytest -q test_count.py',120,1425,44,'start');
const gy=1900,s=0.5,head=gy-790*s;
person(260,gy,{s,pose:'wave',mood:'happy',look:1});
cBubble('i broke it on purpose, and the test shouted. good.',850,1650,{to:[300,head],size:48,maxW:620});
cLabel('an',305,1780);
signature();
