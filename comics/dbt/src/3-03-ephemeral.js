// size: 1500x2000
// out: comics/dbt/images/3-03-ephemeral.png
// kit: tools/comic-kit.js
// Reader gets: an ephemeral model is never built in the warehouse; dbt pastes its SQL into the models that use it.
cCaption('some steps need no table at all.\ndbt can paste them in.',170);
frame(120,320,1060,230,'editor','int_booking_payments.sql');
lines(["{{ config(materialized='ephemeral') }}",'select booking_id, ...'],160,455,42,62);
arrow([[1190,450],[1330,540],[1340,680],[1250,780]],{stroke:BLUE,strokeWidth:3.4});
highlight(268,766,746,58);
frame(120,640,1120,480,'editor','compiled fct_bookings.sql');
lines(['with __dbt__cte__int_booking_payments as (','  select booking_id,','    sum(amount) as total_amount, ...',')','select ...'],180,808,42,66);
text('nothing new in the warehouse.',750,1185,40,'middle',GREY);
text('good for small steps, hard to look inside.',750,1237,40,'middle',GREY);
const gy=1800,s=0.52,head=gy-790*s;
person(300,gy,{s,pose:'think',mood:'neutral',look:1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('same result, one object less. but i can\u2019t query this step alone.',900,1440,{to:[335,head],size:46,maxW:600});
cLabel('an',300-70*s,gy-380*s,{side:'left'});
text('an tries it, then removes the line: a view again.',750,1885,40,'middle',GREY);
signature();
