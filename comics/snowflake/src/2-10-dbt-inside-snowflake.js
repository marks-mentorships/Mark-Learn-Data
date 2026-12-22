// size: 1500x2000
// out: comics/snowflake/images/2-10-dbt-inside-snowflake.png
// kit: tools/comic-kit.js
// Reader gets: the dbt project can also live inside snowflake, where a task runs it on a schedule with no laptop involved.
cCaption('an\u2019s laptop sleeps at night. so the dbt project moves into snowflake.',150,{size:60,maxW:1300});
// closed laptop
rect(70,560,270,40,{strokeWidth:3}); line(55,610,355,610,{strokeWidth:3});
text('z',180,520,42,'middle',GREY); text('z',225,480,48,'middle',GREY); text('z',280,435,56,'middle',GREY);
rect(400,310,1030,450,{strokeWidth:3.4}); text('snowflake',915,375,48);
ell(540,480,110,110); line(540,480,540,440,{strokeWidth:3}); line(540,480,570,495,{strokeWidth:3});
text('task DBT_NIGHTLY',620,498,44,'start');
arrow([[760,520],[765,545],[768,578]],{strokeWidth:2.8});
rect(510,585,520,70,{strokeWidth:2.4}); text('dbt project LEARN_DBT',770,634,40);
arrow([[1040,620],[1075,625],[1100,645]],{strokeWidth:2.8});
cyl(1110,570,230,160); text('DBT_PROD',1225,675,38);
highlight(200,980,525,52);
rect(90,790,1320,320,{strokeWidth:2.6});
lines(['CREATE TASK WORK.DBT_NIGHTLY','  WAREHOUSE = LEARN_WH',"  SCHEDULE = 'USING CRON 0 6 * * * UTC'",'AS EXECUTE DBT PROJECT WORK.LEARN_DBT',"  ARGS = 'build --target prod';"],140,850,44,56);
lines(['new tasks start suspended. the schedule begins after RESUME'],750,1155,38,50,'middle',GREY);
const gy=1920,s=0.5,head=gy-790*s;
person(270,gy,{s,mood:'neutral',look:1}); person(1130,gy,{s,mood:'unsure',look:-1});
cLabel('tuan',225,gy-180,{side:'left'}); cLabel('an',1175,gy-180);
cBubble('6:00 UTC is one in the afternoon in hanoi.',390,1330,{to:[280,head],size:44,maxW:620});
cBubble('ah. nightly for someone else, then.',1080,1330,{to:[1125,head],size:44,maxW:520});
signature();
