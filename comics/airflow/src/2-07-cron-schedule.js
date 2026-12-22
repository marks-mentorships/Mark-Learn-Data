// size: 1500x2000
// out: comics/airflow/images/2-07-cron-schedule.png
// kit: tools/comic-kit.js
// Reader gets: A cron string has five fields and Airflow reads it in UTC unless you set a timezone.
cCaption('linh wants the numbers at 6 in the morning. at 6 they are not there.',130,{size:60,maxW:1200});
[['0','minute',270,540],['6','hour',510,600],['*','day of month',750,540],['*','month',990,600],['*','day of week',1230,540]].forEach(([c,n,x,y])=>{
  text(c,x,390,130); line(x,420,x,y-42,{strokeWidth:2.4}); text(n,x,y,42);});
const clk=(x,hx,hy)=>{ell(x,740,190,190);line(x,740,x,672,{strokeWidth:4});line(x,740,x+hx,740+hy,{strokeWidth:6});};
clk(420,0,48); clk(1080,24,-42);
text('=',750,765,100);
text('06:00 UTC',420,885,46); text('13:00 in hanoi',1080,885,46);
const yc=frame(60,910,850,360,'editor');
highlight(385,yc+143,388,50);
lines(['@dag(','    schedule="0 6 * * *",','    start_date=pendulum.datetime(','        2024, 1, 1, tz="Asia/Ho_Chi_Minh"','    ),',')'],100,yc+42,38,46);
text('@daily is short',1190,1110,42,'middle',GREY); text('for 0 0 * * *',1190,1165,42,'middle',GREY);
const gy=1900,s=0.37,head=gy-790*s;
person(330,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1170,gy,{s,pose:'think',mood:'unsure',look:-1});
cLabel('linh',285,gy-170,{side:'left'}); cLabel('an',1215,gy-170);
cBubble('the report came at 1 pm.',380,1413,{to:[335,head-6],size:44,maxW:400});
cBubble("airflow's clock is UTC. i have to say hanoi.",1090,1413,{to:[1165,head-6],size:44,maxW:560});
signature();
