// size: 1500x2000
// out: comics/dbt/images/2-04-fact-table.png
// kit: tools/comic-kit.js
// Reader gets: `fct_bookings` keeps one row per booking by joining only to tables that have one row per booking; joining raw payments would double booking 43.
const dTbl=(x,y,ws,rows,sz=40,rh=62)=>{const tw=ws.reduce((a,b)=>a+b,0),th=rows.length*rh;rect(x,y,tw,th,{strokeWidth:2.8});
  rows.slice(1).forEach((r,i)=>line(x,y+(i+1)*rh,x+tw,y+(i+1)*rh,{strokeWidth:i?1.6:2.6,stroke:i?GREY:INK}));
  let cx=x;ws.forEach((w,j)=>{if(j)line(cx,y,cx,y+th,{strokeWidth:2});rows.forEach((r,i)=>text(r[j],cx+w/2,y+i*rh+rh/2+sz*0.33,sz));cx+=w;});};
cCaption('the table everyone wants: one row per booking, with its money',130,{size:62,maxW:1200});
frame(150,250,1200,390,'editor','fct_bookings.sql');
highlight(492,526,458,54);
lines(["from {{ ref('stg__bookings') }} b","left join {{ ref('stg__users') }} u",'    using (user_id)',"left join {{ ref('int_booking_payments') }} p",'    using (booking_id)'],200,380,42,58);
text('fct_bookings',80,688,44,'start');
dTbl(80,710,[230,230,240,220,160],[['booking_id','first_name','created_at','status','amount'],['42','Lan','2020-01-03','completed','40'],['43','Khoa','2020-01-04','paid','45'],['44','Mai','2020-01-04','pending','0'],['45','Duc','2020-01-05','cancelled','0'],['46','Khoa','2020-01-05','paid','60']],38,52);
lines(['joined to stg__payments instead:','6 rows. booking 43 twice.'],750,1085,42,52,'middle',GREY);
const gy=1900,s=0.42,head=gy-790*s;
person(300,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1180,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('tuan',300-70*s,gy-380*s,{side:'left'}); cLabel('an',1180+70*s,gy-380*s);
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('five bookings in the app. how many rows here?',370,1340,{to:[300,head],size:44,maxW:450});
cBubble('five. i check that first, every time.',1100,1340,{to:[1175,head],size:44,maxW:420});
signature();
