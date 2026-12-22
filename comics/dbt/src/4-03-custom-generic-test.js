// size: 1500x2000
// out: comics/dbt/images/4-03-custom-generic-test.png
// kit: tools/comic-kit.js
// Reader gets: you can write your own named test once and then use it on any column, just like the built-in ones.
cCaption('an wants the same check on many columns. so an gives it a name.',140,{size:62,maxW:1300});
frame(100,300,1300,420,'editor','tests/generic/non_negative.sql');
lines(['{% test non_negative(model, column_name) %}','select *','from {{ model }}','where {{ column_name }} < 0','{% endtest %}'],150,430,42,62);
frame(100,790,800,490,'editor','_models.yml');
highlight(180,1000,370,54);
lines(['- name: total_amount','  tests:','    - non_negative','- name: payment_count','  tests:','    - non_negative'],150,915,42,62);
// from the test's name to the line that uses it
arrow([[510,450],[800,540],[980,800],[570,1030]],{stroke:BLUE,strokeWidth:3.4});
frame(100,1340,1300,170,'terminal');
text('PASS non_negative_int_booking_payments_total_amount',150,1472,40,'start');
const gy=1900,s=0.45,head=gy-790*s;
person(330,gy,{s,pose:'rest',mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('written once, used on two columns. it still looks for bad rows.',900,1700,{to:[385,head+30],size:46,maxW:600});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
