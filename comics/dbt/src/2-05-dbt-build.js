// size: 1500x2000
// out: comics/dbt/images/2-05-dbt-build.png
// kit: tools/comic-kit.js
// Reader gets: `dbt build` builds everything in dependency order, and `+fct_bookings` means that model and everything before it.
cCaption('one command builds all six models, in the right order',130,{size:62,maxW:1100});
frame(80,270,1340,690,'terminal');
highlight(224,884,164,56);
lines(['$ dbt build','OK created sql view model main.stg__users','OK created sql view model main.stg__bookings','OK created sql view model main.stg__payments','OK created sql view model main.int_booking_payments','OK created sql table model main.dim_users','OK created sql table model main.fct_bookings'],120,405,40,66);
text('Done. PASS=6 WARN=0 ERROR=0 SKIP=0 NO-OP=0 TOTAL=6',120,925,40,'start');
const c='dbt build --select +fct_bookings';
const t=text(c,750,1120,56);
const n=t.getStartPositionOfChar(c.indexOf('+')), e=t.getEndPositionOfChar(c.indexOf('+')), px=(n.x+e.x)/2;
ell(px-4,1103,44,64,{stroke:BLUE,strokeWidth:4});
line(px,1140,px,1185,{strokeWidth:2,stroke:GREY});
text('+ in front: everything it needs, too',px,1235,42,'middle',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(300,gy,{s,pose:'wave',mood:'happy',look:1});
cLabel('an',300-70*s,gy-380*s,{side:'left'});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('that was my whole morning routine. in one line.',900,1500,{to:[340,head],size:48,maxW:560});
signature();
