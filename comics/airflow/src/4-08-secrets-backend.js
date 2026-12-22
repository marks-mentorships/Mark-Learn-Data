// size: 1500x2000
// out: comics/airflow/images/4-08-secrets-backend.png
// kit: tools/comic-kit.js
// Reader gets: Airflow can fetch logins from a central vault, and the dag code stays the same.
cCaption('the company now keeps all its passwords in one vault. airflow can read it.',140,{size:62});
rect(230,290,1040,100,{strokeWidth:2.4});text('BaseHook.get_connection("payments_api")',750,355,44);
highlight(55,455,390,470);
rect(60,460,380,460);
[560,1060].forEach(x=>rect(x,460,380,460,{stroke:GREY}));
[250,750,1250].forEach((x,i)=>ell(x+150,800,20,20,{strokeWidth:2,stroke:i?GREY:INK}));
text('1 secrets backend',250,520,40);
rect(170,550,160,150);ell(250,625,80,80);line(250,585,250,665);line(210,625,290,625);
text('for example',250,750,38,'middle',GREY);text('AWS Secrets',250,790,38,'middle',GREY);text('Manager',250,830,38,'middle',GREY);
line(75,878,88,894,{strokeWidth:5});line(88,894,112,860,{strokeWidth:5});text('found, stop here',275,890,38);
text('2 environment',750,520,40,'middle',GREY);text('variable',750,570,40,'middle',GREY);
text('AIRFLOW_CONN_',750,680,38,'middle',GREY);text('PAYMENTS_API',750,730,38,'middle',GREY);text('not asked',750,865,40,'middle',GREY);
text('3 metadata db',1250,520,40,'middle',GREY);cyl(1170,570,160,200,{stroke:GREY});text('not asked',1250,865,40,'middle',GREY);
arrow([[450,690],[500,680],[550,690]],{stroke:GREY});arrow([[950,690],[1000,680],[1050,690]],{stroke:GREY});
text('airflow/connections/payments_api',60,975,38,'start');
const gy=1880,s=0.62,head=gy-790*s;
person(250,gy,{s,mood:'happy',look:1});person(1250,gy,{s,mood:'happy',look:-1});
cBubble('i change the password in one place.',390,1172,{to:[260,head],size:46,maxW:420});
cBubble("and my dag doesn't change at all.",1110,1160,{to:[1240,head],size:46,maxW:420});
cLabel('tuan',200,gy-220,{side:'left'});cLabel('an',1300,gy-220);
signature();
