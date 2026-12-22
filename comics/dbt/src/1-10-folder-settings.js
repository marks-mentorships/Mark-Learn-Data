// size: 1500x2000
// out: comics/dbt/images/1-10-folder-settings.png
// kit: tools/comic-kit.js
// Reader gets: one setting per folder in `dbt_project.yml` decides whether its models become views or tables.
cCaption('one setting per folder: staging becomes views, marts become tables',140,{size:60,maxW:1200});
highlight(192,709,385,58);
const a=frame(60,300,850,500,'editor','dbt_project.yml');
lines(['models:','  dbt_project:','    staging:','      +materialized: view','    marts:','      +materialized: table'],100,a+62,42,64);
text('view: saves the query',950,520,42,'start',GREY);
text('table: saves the rows',950,680,42,'start',GREY);
const b=frame(60,860,1380,310,'terminal');
lines(['$ dbt run','1 of 2 OK created sql view model main.stg__users','2 of 2 OK created sql table model main.dim_users'],100,b+66,40,62);
arrow([[345,a+308],[760,a+300],[1100,790],[1180,990],[1048,b+174]],{stroke:BLUE,strokeWidth:3.6});
const gy=1890,s=0.55,head=gy-790*s;
person(1200,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('stg__users first, then dim_users. i didn\u2019t say the order anywhere.',600,1400,{to:[1185,head],size:46,maxW:540});
cLabel('an',1200+70*s,gy-380*s);
signature();
