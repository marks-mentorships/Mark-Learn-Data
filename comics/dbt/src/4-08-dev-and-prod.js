// size: 1500x2000
// out: comics/dbt/images/4-08-dev-and-prod.png
// kit: tools/comic-kit.js
// Reader gets: the same project can build into a dev or a prod warehouse; --target prod picks the second one.
cCaption('same models, two places: one to try things, one for everybody',140,{size:60,maxW:1200});
frame(250,270,1000,520,'editor','profiles.yml');
lines(['  target: dev','  outputs:','    dev:','      type: duckdb','      path: ../database/dev.duckdb','    prod:','      type: duckdb','      path: ../database/prod.duckdb'],300,390,42,52);
text('dbt build',350,860,44);
highlight(1060,818,290,56);
text('dbt build --target prod',1110,860,44);
arrow([[350,885],[355,915],[350,950]]);
arrow([[1150,885],[1158,915],[1150,950]],{stroke:BLUE,strokeWidth:3.4});
cyl(220,960,260,200);text('dev.duckdb',350,1215,44);
cyl(1020,960,260,200);text('prod.duckdb',1150,1215,44);
text('raw data must be loaded here too',1150,1265,38,'middle',GREY);
lines(['a scheduler starts','the prod build','each night.','dbt has no clock','of its own.'],750,975,38,50,'middle',GREY);
const gy=1835,s=0.45,head=gy-790*s;
person(140,gy,{s,pose:'rest',mood:'happy',look:1});
person(1360,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('if i forget the flag, i only touch dev. that\u2019s the default.',800,1445,{to:[1330,head+30],size:42,maxW:580});
cBubble('good. i\u2019ll schedule the prod one for 2 am.',700,1745,{to:[180,head+30],size:42,maxW:700});
text('tuan',140,gy+60,48);text('an',1360,gy+60,48);
signature();
