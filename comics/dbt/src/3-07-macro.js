// size: 1500x2000
// out: comics/dbt/images/3-07-macro.png
// kit: tools/comic-kit.js
// Reader gets: a macro is a piece of SQL with a name; dbt pastes it in wherever it is called, so a rule lives in one place.
cCaption('an keeps copying the same bit of sql.\na macro gives it a name.',170,{size:62});
frame(110,320,1280,320,'editor','macros/cents_to_dollars.sql');
lines(['{% macro cents_to_dollars(column_name) %}','round( 1.0 * {{ column_name }} / 100, 2 )','{% endmacro %}'],160,455,44,66);
text('you write',750,735,42,'middle',GREY);
highlight(285,772,690,66);
text("{{ cents_to_dollars('amount') }} as amount",750,820,46);
arrow([[750,860],[765,920],[750,985]],{stroke:BLUE,strokeWidth:3.4});
text('the warehouse gets',750,1050,42,'middle',GREY);
text('round( 1.0 * amount / 100, 2 ) as amount',750,1130,46);
text('this is jinja. {{ }} prints something, {% %} does something.',750,1240,40,'middle',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(320,gy,{s,pose:'wave',mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('if the rounding rule changes, i fix one file.',900,1470,{to:[345,head],size:50,maxW:540});
cLabel('an',320+70*s,gy-280*s);
signature();
