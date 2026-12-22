// size: 1500x2000
// out: comics/airflow/images/2-04-hooks.png
// kit: tools/comic-kit.js
// Reader gets: A hook reads the connection and talks to the outside system, so the task never handles the URL or the password.
cCaption('how does a task reach the payments API? through a hook.',140,{size:62,maxW:1200});
const by=360;
rect(40,by,290,150); text('task',185,by+62,44); text('fetch',185,by+118,44);
highlight(415,by-14,300,178);
rect(430,by,270,150); text('HttpHook',565,by+92,46);
rect(790,by,670,150); text('https://pay.example.com/payments',1125,by+88,38);
arrow([[336,by+75],[380,by+70],[422,by+75]],{strokeWidth:3});
arrow([[708,by+75],[745,by+70],[783,by+75]],{stroke:BLUE,strokeWidth:3.4});
rect(380,by+270,370,150); text('connection',565,by+332,42); text('payments_api',565,by+388,42);
arrow([[565,by+266],[570,by+215],[565,by+170]],{strokeWidth:3});
text('host + password',780,by+355,42,'start',GREY);
const yc=frame(120,810,1260,378,'editor');
lines(['@task','def fetch():','    hook = HttpHook(method="GET", http_conn_id="payments_api")','    response = hook.run("/payments")','    print(response.status_code)'],170,yc+52,39,52);
const gy=1900,s=0.45,head=gy-790*s;
person(300,gy,{s,pose:'rest',mood:'happy',look:1});
person(1200,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('tuan',255,gy-180,{side:'left'}); cLabel('an',1245,gy-180);
cBubble('the hook knows how to connect.',360,1355,{to:[305,head-6],size:44,maxW:420});
cBubble('and my task only says what it wants.',1110,1355,{to:[1190,head-6],size:44,maxW:520});
signature();
