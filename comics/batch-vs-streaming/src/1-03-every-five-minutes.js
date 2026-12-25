// size: 1500x2000
// out: comics/batch-vs-streaming/images/1-03-every-five-minutes.png
// kit: tools/comic-kit.js
// kit: comics/batch-vs-streaming/kit.js
// Reader gets: micro-batch is the same job on a much shorter schedule. Every five minutes, an event waits 3 minutes on average, and only 1,409 of 68,832 runs find something.
cCaption('can the bucket be smaller?\na cup every five minutes: micro-batch.',150,{size:62,maxW:1400});
text('4 january 2020: 288 runs, one cup for each',W/2,345,42,'middle',GREY);
const x0=150,y0=455,dx=54.5,dy=62;
[[0,'0:00'],[6,'6:00'],[12,'12:00'],[18,'18:00']].forEach(([h,l])=>text(l,x0+h*dx-18,425,40,'start'));
[[0,':00'],[3,':15'],[6,':30'],[9,':45']].forEach(([r,l])=>text(l,x0-32,y0+r*dy+34,38,'end'));
// the run that finds each event: 09:12 -> 9:15, 10:30 -> 10:35, 11:30 -> 11:35, 14:12 -> 14:15, 20:38 -> 20:40
const full=['9:3','10:7','11:7','14:3','20:8'];
for(let h=0;h<24;h++)for(let r=0;r<12;r++)bvCup(x0+h*dx,y0+r*dy,32,36,full.includes(h+':'+r));
ell(x0+9*dx,y0+3*dy+18,74,78,{stroke:BLUE,strokeWidth:4});
ell(125,1318,58,58,{stroke:BLUE,strokeWidth:4});
lines(['booking 43 was made at 9:12.','the run at 9:15 found it.'],175,1332,44,60);
bvCup(1010,1296,32,36,true);text('found an event: 5',1045,1330,40,'start');
bvCup(1010,1356,32,36,false);text('found nothing: 283',1045,1390,40,'start');
line(110,1450,1390,1450,{strokeWidth:2.4});
text('68,832',480,1560,84,'end');text('runs in 239 days',520,1555,50,'start');
highlight(250,1600,850,100);
text('1,409',480,1680,84,'end');text('of them find something',520,1675,50,'start');
text('3 minutes',480,1800,64,'end');text('an event waits, on average',520,1798,50,'start');
signature();
