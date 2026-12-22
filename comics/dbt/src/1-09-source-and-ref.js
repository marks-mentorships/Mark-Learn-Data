// size: 1500x2000
// out: comics/dbt/images/1-09-source-and-ref.png
// kit: tools/comic-kit.js
// Reader gets: `source()` points to a raw table and `ref()` points to another model, and from those calls dbt works out the build order by itself.
cCaption('an stops typing table names. source() and ref() tell dbt what comes first.',130,{size:60,maxW:1250});
highlight(298,610,352,62);
const a=frame(100,270,1060,170,'editor','stg__users.sql');
text("from {{ source('raw', 'raw_users') }}",140,a+65,42,'start');
const b=frame(100,490,1060,210,'editor','dim_users.sql');
text("from {{ ref('stg__users') }}",140,b+85,42,'start');
[[50,'raw_users'],[595,'stg__users'],[1140,'dim_users']].forEach(([x,n])=>{rect(x,800,310,100,{strokeWidth:3});text(n,x+155,865,44);});
arrow([[368,850],[475,844],[587,850]]);text('source()',478,815,40);
arrow([[913,850],[1022,844],[1132,850]],{stroke:BLUE,strokeWidth:3.6});text('ref()',1022,815,40);
lines(['declared in _sources.yml,','loaded by tuan'],60,960,38,48,'start',GREY);
text('this map is called the DAG. arrows never loop back.',750,1065,40,'middle',GREY);
const gy=1890,s=0.48,head=gy-790*s;
person(250,gy,{s,pose:'think',mood:'happy',look:1});
person(1250,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('so dbt reads my files and finds the order?',390,1270,{to:[280,head],size:46,maxW:420});
cBubble('yes. no more order in your head.',1100,1270,{to:[1240,head],size:46,maxW:400});
cLabel('an',250-70*s,gy-380*s,{side:'left'});
cLabel('tuan',1250+70*s,gy-380*s);
signature();
