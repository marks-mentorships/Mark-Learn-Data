// size: 1500x2000
// out: comics/capstone/images/2-09-days-with-nothing.png
// kit: tools/comic-kit.js
// Reader gets: a table with every day in it keeps the days without bookings visible, as a zero and not as a gap.
cCaption('a day with no bookings has no row. so a chart would skip it.',140,{size:62});
text('from the bookings only',370,370,44); text('start from dim_dates',1130,370,44);
[60,820].forEach(x=>line(x,395,x+620,395,{strokeWidth:2.4}));
const day=(x,i,d,v)=>{text(d,x+20,465+i*75,44,'start');text(v,x+590,465+i*75,44,'end');};
day(60,0,'2020-01-06','3,561.90'); day(60,1,'2020-01-07','3,809.38');
rect(70,575,600,140,{stroke:GREY,strokeWidth:2.4,strokeLineDash:[16,14]});
[['2020-01-06','3,561.90'],['2020-01-07','3,809.38'],['2020-01-08','0.00'],['2020-01-09','0.00']].forEach(([d,v],i)=>day(820,i,d,v));
text('first week loaded: the 8th and 9th are not in yet',W/2,790,40,'middle',GREY);
text('dim_dates: 91 rows, one for every day of the quarter',W/2,900,44);
highlight(190,1108,164,58);
let y=frame(150,950,1200,280,'editor');
text('from analytics.dim_dates as d',200,y+65,42,'start');
text('left join analytics.fct_bookings as f',200,y+125,42,'start');
text('on f.paid_date = d.date_day',240,y+185,42,'start');
const gy=1860,s=0.6,head=gy-790*s;
person(1220,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('an',1265,gy-220);
cBubble('a zero is a question. a gap is easy to miss.',520,1520,{to:[1190,head],size:50,maxW:480});
signature();
