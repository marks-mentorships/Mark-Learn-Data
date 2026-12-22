// size: 1500x2000
// out: comics/snowflake/images/2-09-dbt-builds.png
// kit: tools/comic-kit.js
// Reader gets: dbt builds each model as a SELECT in the right order, and signs in as its own user that can read the raw data but not change it.
cCaption('an brings dbt. it gets its own user, and it may only read the raw tables.',150,{size:60,maxW:1300});
rect(70,400,520,370); text('dbt on an\u2019s laptop',330,480,46);
text('user LEARN_DBT',330,600,42); text('role',330,665,40); text('LEARN_TRANSFORMER',330,715,40);
rect(720,310,710,180); text('RAW',1075,385,50);
highlight(945,416,260,54); text('read only',1075,458,42);
rect(720,540,710,470); text('DBT_DEV',900,610,50); rect(1150,570,230,60,{strokeWidth:2}); text('owns it',1265,612,40);
rect(750,670,310,80,{strokeWidth:2.4}); text('stg_customers',905,723,38);
rect(1090,670,310,80,{strokeWidth:2.4}); text('stg_orders',1245,723,38);
rect(850,840,450,140,{strokeWidth:2.4}); text('customer_orders',1075,900,42); text('100 rows',1075,955,40);
arrow([[905,755],[940,800],[990,832]],{strokeWidth:2.8}); arrow([[1245,755],[1210,800],[1160,832]],{strokeWidth:2.8});
arrow([[595,480],[660,430],[710,400]],{strokeWidth:2.6}); text('reads',650,385,38,'middle',GREY);
arrow([[595,640],[650,670],[710,700]],{strokeWidth:2.6}); text('builds',650,740,38,'middle',GREY);
frame(70,1030,1360,145,'terminal');
text('$ uv run dbt build --project-dir ... --profiles-dir ...',110,1151,40,'start');
const gy=1920,s=0.5,head=gy-790*s;
person(270,gy,{s,mood:'unsure',look:1}); person(1130,gy,{s,mood:'neutral',look:-1});
cLabel('tuan',225,gy-180,{side:'left'}); cLabel('an',1175,gy-180);
cBubble('why not run it as admin?',350,1330,{to:[280,head],size:44,maxW:520});
cBubble('one wrong model could replace anything admin can see.',1050,1330,{to:[1125,head],size:44,maxW:680});
signature();
