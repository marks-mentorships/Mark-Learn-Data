// size: 2000x1125
// out: decks/analytics-stack/images/32-date-dimension.png
// Reader gets: a date dimension holds a row per day with weekend and holiday flags, so a fact row joins to it to answer calendar questions.
text('the date dimension',1000,115,80);
const tbl=(x,y,cw,head,rows,rh=70)=>{const w=cw.reduce((a,b)=>a+b,0);rect(x,y,w,rh*(rows.length+1));line(x+8,y+rh,x+w-8,y+rh,{strokeWidth:2.4});
  let cx=x;cw.forEach((c,j)=>{if(j)line(cx,y+8,cx,y+rh*(rows.length+1)-8,{strokeWidth:1.6,stroke:GREY});
    text(head[j],cx+18,y+rh-20,38,'start',GREY);rows.forEach((r,i)=>text(r[j],cx+18,y+rh*(i+2)-20,40,'start'));cx+=c;});return w;};
// violet under the is_weekend + is_holiday columns
highlight(765,258,590,275);
text('dim_date',80,225,50,'start');
tbl(80,260,[200,250,250,250,330,200],['date_key','date','day_name','is_weekend','is_holiday','quarter'],
  [['20200101','2020-01-01','wednesday','no','yes (new year)','2020-Q1'],['20200103','2020-01-03','friday','no','no','2020-Q1'],['20200104','2020-01-04','saturday','yes','no','2020-Q1']]);
text('one row',1610,380,46,'start');text('per day',1610,432,46,'start');
// fact row joins to it
text('fact_orders',80,690,50,'start');
tbl(80,715,[190,230,170],['order_id','date_key','amount'],[['1001','20200104','30']]);
arrow([[460,708],[420,630],[255,548]],{strokeWidth:3,stroke:BLUE});
text('join on date_key',520,620,42,'start',GREY);
// the question
text('weekend vs weekday sales?',820,740,46,'start');
lines(['select is_weekend, sum(amount)','from fact_orders','join dim_date using (date_key)','group by 1'],820,800,40,50);
text('one join, no date maths',820,1030,42,'start',GREY);
text('a raw timestamp 2020-01-04 09:15',80,960,42,'start',GREY);
text('cannot say "holiday"',80,1012,42,'start',GREY);
signature();
