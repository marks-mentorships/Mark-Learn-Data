// size: 1500x2000
// out: comics/cicd/images/1-07-sqlfluff.png
// kit: tools/comic-kit.js
// Reader gets: sqlfluff does the same for SQL: it needs the dialect, it fills in the dbt names first, and it never checks the numbers.
cCaption('sqlfluff is a linter for SQL. it has to know which database you write for.',100,{size:60,maxW:1250});
const a=frame(60,240,1120,170,'editor','extra.sql');
text("SELECT city, revenue from {{ ref('city_revenue') }}",100,a+65,38,'start');
arrow([[400,420],[410,520],[420,640]]);
rect(860,460,560,330,{strokeWidth:3});text('.sqlfluff',1140,515,42);line(860,540,1420,540,{strokeWidth:2});
highlight(892,610,360,52);
lines(['[sqlfluff]','dialect = duckdb','templater = jinja','max_line_length = 88'],905,595,38,52);
rect(240,650,420,150,{strokeWidth:5});text('sqlfluff',450,747,60);[280,620].forEach(x=>ell(x,690,22,22,{strokeWidth:2}));
arrow([[850,640],[760,680],[675,715]]);
text('L:   1 | P:   1 | CP01 | Keywords must be lower case.',80,885,38,'start');
arrow([[360,915],[355,945],[360,975]]);
text('sqlfluff fix',400,960,40,'start');
const b=frame(60,990,760,330,'editor','extra.sql');
lines(['select','    city,','    revenue',"from {{ ref('city_revenue') }}"],100,b+55,38,52);
['{{ ref(...) }}','is filled in first'].forEach((l,i)=>text(l,630,490+i*56,40,'middle',GREY));
const gy=1900,s=0.55,head=gy-790*s;
person(1260,gy,{s,mood:'happy',look:-1});
cBubble('tidy SQL can still give a wrong number. that check comes later.',600,1540,{to:[1215,head+25],size:46,maxW:600});
cLabel('an',1260+70*s,gy-280*s,{size:40});
signature();
