// size: 1500x2000
// out: comics/capstone/images/4-03-three-tries.png
// kit: tools/comic-kit.js
// Reader gets: two retries mean three tries, and when a task fails for good, the tasks after it never start.
cCaption('suppose load fails at one in the morning. who wakes up?',140,{size:62,maxW:1100});
text('"retries": 2, "retry_delay": timedelta(minutes=5)',W/2,370,40);
const tick=(x,y)=>{line(x-25,y,x-5,y+22,{strokeWidth:6});line(x-5,y+22,x+35,y-28,{strokeWidth:6});};
const cross=(x,y)=>{line(x-22,y-22,x+22,y+22,{strokeWidth:6});line(x+22,y-22,x-22,y+22,{strokeWidth:6});};
rect(120,450,320,150);text('ingest',280,540,48);tick(520,525);text('success',600,540,44,'start');
arrow([[280,610],[268,635],[280,665]]);
rect(120,680,320,150);text('load',280,770,48);
cross(510,755);text('wait 5 min',665,745,38,'middle',GREY);cross(820,755);text('wait 5 min',975,745,38,'middle',GREY);cross(1130,755);
text('failed',1200,770,46,'start');
highlight(720,810,200,64);text('3 tries',820,858,48);
arrow([[280,840],[268,885],[280,930]]);
const d={strokeLineDash:[16,14]};
rect(120,945,320,150,d);text('transform',280,1035,48);text('upstream_failed',500,1010,44,'start');text('never started',500,1070,44,'start',GREY);
text('the dashboard keeps the last good numbers',W/2,1150,44);
const gy=1870,s=0.55,head=gy-790*s;
person(1150,gy,{s,mood:'happy',look:-1});text('an',1150,gy+80,48);
// moon, closed laptop, table
curve([[180,1480],[120,1510],[110,1580],[170,1630],[240,1615],[185,1590],[160,1540],[180,1480]]);
line(200,1700,680,1700);line(230,1700,230,1870);line(650,1700,650,1870);
rect(310,1668,260,28);
cBubble('it tries again without me. and it never builds on half the data.',610,1340,{to:[1110,head],size:44,maxW:640,think:true});
signature();
