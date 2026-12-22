// size: 1500x2000
// out: comics/dbt/images/2-07-built-in-tests.png
// kit: tools/comic-kit.js
// Reader gets: dbt has four built-in tests that you switch on in a yaml file next to the model: unique, not_null, accepted_values and relationships.
cCaption('it all runs. but is it right? dbt has four tests built in.',130,{size:62,maxW:1100});
frame(250,270,1000,480,'editor','_models.yml');
highlight(430,605,210,118);
lines(['- name: fct_bookings','  columns:','    - name: booking_id','      tests:','        - unique','        - not_null'],300,400,44,62);
[['unique:','no value twice',60,790],['not_null:','no empty value',770,790],['accepted_values:','only words from a list',60,980],['relationships:','every user_id exists\nin dim_users',770,980]].forEach(([n,d,x,y])=>{
  rect(x,y,670,165,{strokeWidth:2.8}); text(n,x+335,y+56,46);
  d.split('\n').forEach((l,i)=>text(l,x+335,y+106+i*44,38,'middle',GREY));});
frame(200,1180,1100,160,'terminal');
text('PASS unique_fct_bookings_booking_id',250,1305,42,'start');
const gy=1890,s=0.55,head=gy-790*s;
person(1150,gy,{s,pose:'think',mood:'happy',look:-1});
cLabel('an',1150+70*s,gy-380*s);
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('two short lines, and booking 43 can never sneak in twice.',600,1540,{to:[1100,head+20],size:46,maxW:560});
signature();
