// size: 1500x2000
// out: comics/dbt/images/1-04-a-model-is-a-select.png
// kit: tools/comic-kit.js
// Reader gets: a dbt model is one SELECT in one .sql file; dbt wraps it in the create statement and the warehouse runs it.
cCaption('a dbt model is one select, saved in one file. dbt writes the rest.',150,{size:64,maxW:1250});
const a=frame(60,360,560,430,'editor','dim_users.sql');
lines(['select','    user_id,','    first_name,','    last_name','from ...'],95,a+70,42,60);
arrow([[630,575],[700,555],[785,575]]);
rect(795,515,170,120,{strokeWidth:3});text('dbt',880,592,56);
arrow([[880,645],[850,760],[730,875]]);
highlight(95,975,720,66);
const b=frame(60,890,800,330,'editor','what the warehouse gets');
lines(['create table dim_users as (','  select ...',')'],105,b+70,44,66);
cyl(1060,830,320,330);text('warehouse',1220,1030,46);
arrow([[975,575],[1140,600],[1215,815]],{stroke:BLUE,strokeWidth:3.6});
lines(['dbt holds no data.','the warehouse does the work.'],1440,1240,40,52,'end',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'think',mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('so i write the question, and never write create table again?',870,1540,{to:[370,head],size:46,maxW:620});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
