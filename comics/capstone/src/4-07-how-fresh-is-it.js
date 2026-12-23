// size: 1500x2000
// out: comics/capstone/images/4-07-how-fresh-is-it.png
// kit: tools/comic-kit.js
// Reader gets: the page must say through which day the data goes, and it reads that from the run log, because the revenue table has rows for empty days too.
cCaption('suppose the run for 31 march had failed. what should the page say?',140,{size:58,maxW:1150});
const tick=(x,y)=>{line(x-22,y,x-4,y+20,{strokeWidth:6});line(x-4,y+20,x+32,y-26,{strokeWidth:6});};
const cross=(x,y)=>{line(x-20,y-20,x+20,y+20,{strokeWidth:6});line(x+20,y-20,x-20,y+20,{strokeWidth:6});};
text('mart_daily_revenue',40,360,44,'start');line(40,385,700,385);
['Da Nang','Hanoi','Hoi An','Saigon'].forEach((c,i)=>{const y=445+i*62;text('2020-03-31',40,y,38,'start');text(c,360,y,38,'start');text('0.00',690,y,38,'end');});
text('newest day: 2020-03-31',40,745,40,'start');cross(670,730);
text('ops.pipeline_runs',820,360,44,'start');line(820,385,1460,385);
[['2020-03-31','failed'],['2020-03-30','success'],['2020-03-29','success']].forEach(([d,st],i)=>{const y=445+i*62;text(d,820,y,38,'start');text(st,1180,y,38,'start');});
text('newest good day: 2020-03-30',820,745,40,'start');tick(1420,730);
const ty=frame(100,840,1300,390,'browser','localhost:8501');
rect(140,ty+30,1220,160,{strokeWidth:2.6});
highlight(170,ty+52,540,60);
text('Data through 2020-03-30. The last run,',180,ty+95,44,'start');text('for 2020-03-31, did not finish',180,ty+160,44,'start');
text('$1,177,396',180,ty+280,68,'start');
const gy=1900,s=0.42,head=gy-790*s;
person(230,gy,{s,look:1});person(1150,gy,{s,pose:'point',to:[970,1545],mood:'happy',look:-1});
text('tuan',230,gy+75,46);text('an',1150,gy+75,46);
cBubble('four zeros. they look like a quiet day.',400,1368,{to:[240,head],size:44,maxW:520});
cBubble('keep the old number, and say it is old.',1090,1368,{to:[1146,head],size:44,maxW:520});
signature();
