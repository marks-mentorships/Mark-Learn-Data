// size: 1500x2000
// out: comics/cicd/images/3-09-a-schema-per-pull-request.png
// kit: tools/comic-kit.js
// Reader gets: CI builds in its own schema, one per pull request, so it never writes over your work or over production.
cCaption('bao wants to see paid nights per city. an opens\npull request 12. where does CI build it?',110,{size:60,maxW:1600});
const db309=(x,n)=>{cyl(x,270,170,150);text(n,x+85,350,44);};
db309(130,'dev');db309(520,'pr_12');db309(730,'pr_13');db309(1140,'prod');
line(1070,440,1380,440);line(1070,380,1380,380);for(let x=1085;x<1400;x+=70)if(x<1130||x>1310)line(x,330,x,460,{strokeWidth:3});
line(1085,460,1085,330);line(1365,460,1365,330);
text('you, on your laptop',215,500,38,'middle',GREY);text('CI, one per pull request',710,500,38,'middle',GREY);text('the readers',1225,500,38,'middle',GREY);
lines(['ci:','  type: duckdb',"  schema: \"{{ env_var('DBT_SCHEMA', 'ci') }}\""],130,575,40,54);
text('profiles.yml',800,575,38,'end',GREY);
const t=frame(60,740,1380,250,'terminal','stays');
highlight(424,t+28,104,54);
lines(['$ DBT_SCHEMA=pr_12 dbt build --target ci','OK created sql table model pr_12.city_revenue ... [OK 4]'],100,t+68,40,70);
const gy=1900,s=0.5,head=gy-790*s;
person(210,gy,{s,mood:'happy',look:1});
person(750,gy,{s,mood:'happy'});
person(1290,gy,{s,mood:'neutral',look:-1});
cBubble('bookings i can count. how many nights were paid?',270,1200,{to:[210,head-4],size:44,maxW:330});
cBubble('one new column. let me open a pull request.',750,1215,{to:[750,head-4],size:44,maxW:300});
cBubble('mine is 13. we will not bump into each other.',1230,1200,{to:[1290,head-4],size:44,maxW:300});
cLabel('bao',210+60*s,gy-380*s);
cLabel('an',750+60*s,gy-380*s);
cLabel('tuan',1290-60*s,gy-380*s,{side:'left'});
signature();
