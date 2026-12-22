// size: 1500x2000
// out: comics/dbt/images/4-09-analysis-to-mart.png
// kit: tools/comic-kit.js
// Reader gets: when people keep asking for the same query, it becomes a real model with a description, an owner and tests.
cCaption('bao asks for the top guests every week. the query earns its own table.',130,{size:60,maxW:1300});
// the sheet
rect(60,270,580,190);
text('analyses/',350,325,40);text('top_users_by_revenue.sql',350,378,40);text('asked every week',350,435,38,'middle',GREY);
arrow([[655,365],[710,355],[770,365]],{stroke:BLUE,strokeWidth:3.4});
rect(790,270,650,190);
text('models/marts/',1115,325,40);text('mart_user_revenue.sql',1115,378,40);text('imports, then logic, then final',1115,435,38,'middle',GREY);
highlight(190,576,1120,58);
rect(200,500,1100,315);line(200,570,1300,570,{strokeWidth:2.4});
const tx=[350,720,1100];
['first_name','lifetime_revenue','lifetime_bookings'].forEach((h,i)=>text(h,tx[i],548,40));
[['Khoa','105','2'],['Lan','100','2'],['Mai','40','1'],['Duc','0','1']].forEach((r,k)=>r.forEach((c,i)=>text(c,tx[i],620+k*58,44)));
frame(200,850,1100,350,'editor','_models.yml');
lines(['- name: mart_user_revenue','  description: "Lifetime revenue per user."','  config:','    meta: {owner: an}','    tags: [revenue]'],250,970,40,52);
frame(200,1225,1100,145,'terminal');
text('$ dbt build --select tag:revenue',250,1345,42,'start');
const gy=1840,s=0.45,head=gy-790*s;
person(130,gy,{s,pose:'wave',mood:'happy',look:1});
person(1370,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('khoa, 105. i\u2019ll send him a thank-you note.',650,1500,{to:[170,head+30],size:44,maxW:540});
cBubble('it\u2019s a tested table now. you don\u2019t need to ask me.',800,1750,{to:[1335,head+30],size:44,maxW:660});
text('bao',130,gy+60,48);text('an',1370,gy+60,48);
signature();
