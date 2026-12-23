// size: 1500x2000
// out: comics/dashboards/images/1-10-the-day-that-was-not-there.png
// kit: tools/comic-kit.js
// Reader gets: GROUP BY shows only days that have rows, so join to a full list of days to see the zeros.
cCaption('a day with no bookings gets no row. a chart draws straight over it.',140,{size:62,maxW:1200});
const base=650,u=24,dot=(x,y)=>ell(x,y,22,22,{fill:INK,fillStyle:'solid',strokeWidth:1});
highlight(1085,base-64,80,80);
[[130,'before',[[0,10],[2,10]]],[870,'after',[[0,10],[1,0],[2,10]]]].forEach(([x,t,pts])=>{
  text(t,x+270,315,50);
  line(x,base,x+510,base,{strokeWidth:2.6,roughness:0.6});line(x,base,x,base-10*u-40,{strokeWidth:2.6,roughness:0.6});
  text('10',x-14,base-10*u+13,38,'end',GREY);text('0',x-14,base+13,38,'end',GREY);
  ['jan 4','jan 5','jan 6'].forEach((d,i)=>{text(d,x+80+i*175,base+60,38);line(x+80+i*175,base-8,x+80+i*175,base+8,{strokeWidth:2});});
  const P=pts.map(([i,v])=>[x+80+i*175,base-v*u]);
  P.slice(1).forEach((p,i)=>line(P[i][0],P[i][1],p[0],p[1],{strokeWidth:3.6,roughness:0.5}));
  P.forEach(([px,py],i)=>{dot(px,py);const v=pts[i][1];text(String(v),px,v?py-24:py-22,42);});});
text('paid bookings from partner sites, january 2026',W/2,765,38,'middle',GREY);
frame(60,795,1380,630,'editor');
lines(['WITH days AS (',"  SELECT unnest(generate_series(DATE '2026-01-04',","    DATE '2026-01-06', INTERVAL 1 DAY))::DATE AS day",')','SELECT days.day, count(b.booking_id) AS paid_bookings','FROM days','LEFT JOIN fct_bookings AS b','  ON b.created_at = days.day',"  AND b.channel = 'partner' AND b.status = 'paid'",'GROUP BY days.day','ORDER BY days.day;'],100,915,38,48);
[[0,'a list of all days',480],[6,'keep every day',730]].forEach(([i,t,x])=>{arrow([[1060,903+i*48],[x,903+i*48]],{strokeWidth:2.4,stroke:GREY});text(t,1080,915+i*48,40,'start',GREY);});
const gy=1900,s=0.5,head=gy-790*s;
person(200,gy,{s,mood:'happy',look:1});
cBubble('nothing happened. that is also news.',820,1610,{to:[225,head],size:48,maxW:560});
cLabel('an',240,1780);
signature();
