// size: 1500x2000
// out: comics/dbt/images/4-02-warn-or-error.png
// kit: tools/comic-kit.js
// Reader gets: a test can be set to warn: the problem is reported but the build goes on, while key checks stay as errors.
cCaption('bao\u2019s team invents a new status.\nshould that stop the whole company?',130,{size:60});
// the row
rect(90,280,520,140);line(90,350,610,350,{strokeWidth:2.4});line(350,280,350,420,{strokeWidth:2});
text('booking_id',220,330,42);text('status',480,330,42);text('47',220,400,44);text('on_hold',480,400,44);
text('unique and not_null on',1040,340,42,'middle',GREY);text('booking_id: still an error',1040,400,42,'middle',GREY);
frame(150,450,1200,500,'editor','_models.yml');
highlight(295,826,300,50);
lines(['- accepted_values:','    arguments:','      values: [pending, paid, completed,','               cancelled, refunded]','    config:','      severity: warn','      where: "created_at >= \'2020-01-01\'"'],200,570,42,58);
frame(150,975,1200,195,'terminal');
lines(['WARN 1 accepted_values_stg__bookings_status','OK created sql table model main.fct_bookings'],200,1095,42,54);
const gy=1910,s=0.45,head=gy-790*s;
person(230,gy,{s,pose:'think',mood:'unsure',look:1});
person(1270,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('we needed "on hold". did i break it again?',390,1335,{to:[240,head],size:42,maxW:480});
cBubble('no. dbt told me, and carried on. let\u2019s talk about it.',1110,1335,{to:[1260,head],size:42,maxW:520});
cLabel('bao',230+80*s,gy-300*s);cLabel('an',1270-80*s,gy-300*s,{side:'left'});
signature();
