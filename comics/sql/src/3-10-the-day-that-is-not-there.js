// size: 1500x2000
// out: comics/sql/images/3-10-the-day-that-is-not-there.png
// kit: tools/comic-kit.js
// Reader gets: GROUP BY shows only days that have rows; join from a calendar to show the empty days as zero.
cCaption('nobody booked on january 2.\nso january 2 is not in the result at all.',130,{size:62,maxW:1400});
text('without a calendar',270,340,40); text('with a calendar',1080,340,40);
highlight(880,480,110,140);
const bars=(x0,step,days,vals)=>{days.forEach((d,i)=>{const x=x0+i*step,h=vals[i]*75;
  if(h)rect(x,600-h,70,h,{strokeWidth:3,fill:GREY,fillStyle:'hachure',hachureGap:16,fillWeight:1});
  text(String(vals[i]),x+35,600-h-18,44);text(d,x+35,650,40);});
  line(x0-20,600,x0+(days.length-1)*step+90,600,{strokeWidth:3});};
bars(110,82,['1','3','4','5'],[2,2,2,1]);
bars(790,120,['1','2','3','4','5'],[2,0,2,2,1]);
text('jan',50,650,38,'start'); text('jan',720,650,38,'start');
frame(30,690,1020,495,'editor','days.sql');
lines(['SELECT CAST(t.day AS DATE) AS day,','       COUNT(b.id) AS new_bookings',"FROM generate_series(DATE '2020-01-01',","                     DATE '2020-01-05',",'                     INTERVAL 1 DAY) AS t(day)','LEFT JOIN bookings AS b','  ON CAST(b.created_at AS DATE) = t.day','GROUP BY t.day','ORDER BY t.day;'],60,800,38,45);
const note=(ls,y,x1,y1)=>{ls.forEach((t,i)=>text(t,1110,y+i*46,40,'start'));line(x1,y1,1095,y-12,{stroke:GREY,strokeWidth:2.2});};
note(['no booking, 0'],830,730,833);
note(['makes one','row per day'],915,870,878);
note(['every day stays'],1035,560,1016);
const gy=1900,s=0.5,head=gy-790*s;
person(140,gy,{s,mood:'happy',look:1});
person(1360,gy,{s,mood:'neutral',look:-1});
cLabel('an',178,gy-220*s);
cLabel('tuan',1322,gy-220*s,{side:'left'});
cBubble('a quiet day is an answer too.',420,1328,{to:[165,head],size:44,maxW:460});
cBubble('start from the calendar, not from the bookings.',1080,1328,{to:[1335,head],size:44,maxW:560});
signature();
