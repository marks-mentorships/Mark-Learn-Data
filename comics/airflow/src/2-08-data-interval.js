// size: 1500x2000
// out: comics/airflow/images/2-08-data-interval.png
// kit: tools/comic-kit.js
// Reader gets: A run can own a window of time, start included and end not, so every row belongs to exactly one run.
cCaption('the run on april 5 does not load april 5. it loads the day that just ended.',110,{size:58,maxW:1250});
text('all times in UTC here',450,270,40,'middle',GREY);
const x0=60,cw=[110,160,200,370],ty=295,rh=64;
highlight(x0,ty+2*rh,840,2*rh);
rect(x0,ty,840,5*rh); line(x0,ty+rh,x0+840,ty+rh);
let cx=x0; cw.slice(0,-1).forEach(k=>{cx+=k;line(cx,ty,cx,ty+5*rh,{strokeWidth:1.8,stroke:GREY});});
[['id','user_id','listing_id','created_at'],['9001','8','2','2026-04-04 05:59'],['9002','5','2','2026-04-04 06:00'],['9003','12','7','2026-04-05 05:59'],['9004','3','4','2026-04-05 06:00']].forEach((r,i)=>{
  let c=x0;r.forEach((v,j)=>{text(v,c+cw[j]/2,ty+i*rh+45,38,'middle',i?INK:GREY);c+=cw[j];});});
curve([[920,ty+2*rh+6],[952,ty+2*rh+25],[948,ty+3*rh-15],[975,ty+3*rh],[948,ty+3*rh+15],[952,ty+4*rh-25],[920,ty+4*rh-6]]);
text('the run of',1000,ty+3*rh-8,42,'start'); text('2026-04-05 06:00',1000,ty+3*rh+45,42,'start');
text('the run before',930,ty+rh+45,40,'start',GREY); text('the next run',930,ty+4*rh+45,40,'start',GREY);
rect(220,650,1060,190);
lines(['schedule=CronDataIntervalTimetable(','    "0 6 * * *", timezone="UTC"',')'],270,705,40,54);
rect(220,865,1060,140);
lines(['WHERE created_at >= data_interval_start','  AND created_at <  data_interval_end'],270,922,40,54);
text('a plain cron string has no window: start and end are the same',W/2,1080,40,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(300,gy,{s,pose:'think',mood:'unsure',look:1});
person(1200,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('tuan',250,gy-200,{side:'left'}); cLabel('an',1250,gy-200);
cBubble('why < and not <= at the end?',380,1280,{to:[305,head-6],size:46,maxW:420});
cBubble('so no booking is counted twice.',1110,1280,{to:[1195,head-6],size:46,maxW:420});
signature();
