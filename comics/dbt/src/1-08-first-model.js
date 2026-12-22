// size: 1500x2000
// out: comics/dbt/images/1-08-first-model.png
// kit: tools/comic-kit.js
// Reader gets: `dbt run` builds a model: the raw `id` column becomes `user_id` in a new view called `stg__users`.
cCaption('an\u2019s first model: rename one column, and run it',150,{size:64,maxW:1300});
highlight(158,413,280,58);
const a=frame(60,260,1000,450,'editor','models/staging/stg__users.sql');
lines(['select','    id as user_id,','    first_name,','    last_name','from main.raw_users'],100,a+62,42,62);
const b=frame(60,750,1380,310,'terminal');
lines(['$ dbt run --select stg__users','1 of 1 OK created sql view model main.stg__users','Done. PASS=1 WARN=0 ERROR=0 SKIP=0 NO-OP=0 TOTAL=1'],100,b+66,40,62);
const ty=1120,rh=66;
rect(820,ty,580,rh*5,{strokeWidth:2.8});line(1090,ty,1090,ty+rh*5,{strokeWidth:2.4});
[1,2,3,4].forEach(i=>line(820,ty+rh*i,1400,ty+rh*i,{strokeWidth:i===1?2.6:1.6}));
[['user_id','first_name'],['3','Lan'],['5','Mai'],['7','Duc'],['12','Khoa']].forEach((r,j)=>{text(r[0],955,ty+rh*j+46,40);text(r[1],1245,ty+rh*j+46,40);});
const gy=1890,s=0.55,head=gy-790*s;
person(330,gy,{s,pose:'wave',mood:'happy',look:1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('the file name became the view name. and it\u2019s green!',440,1240,{to:[345,head],size:46,maxW:480});
cLabel('an',330+70*s,gy-380*s);
signature();
