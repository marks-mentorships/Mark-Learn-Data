// size: 1500x2000
// out: comics/airflow/images/2-02-variables-connections.png
// kit: tools/comic-kit.js
// Reader gets: Settings live in Variables, logins live in Connections, and the dag file holds only their names.
cCaption('the payments API needs a password. it must not sit in the code.',140,{size:62,maxW:1200});
rect(60,320,500,420); line(60,400,560,400);
text('Admin > Variables',310,376,42);
text('Key',100,480,38,'start',GREY); text('min_rows',100,535,44,'start');
text('Value',100,615,38,'start',GREY); text('100',100,670,44,'start');
text('a setting',310,785,42,'middle',GREY);
rect(640,320,800,420); line(640,400,1440,400);
text('Admin > Connections',1040,376,42);
[['Connection Id','payments_api'],['Connection Type','HTTP'],['Host','pay.example.com'],['Schema','https'],['Password','******']].forEach(([k,v],i)=>{
  const y=465+i*62;text(k,680,y,38,'start',GREY);text(v,1040,y,42,'start');});
text('a login',1040,785,42,'middle',GREY);
const yc=frame(60,830,1380,330,'editor');
highlight(812,yc+184,272,52);
lines(['@task','def check():','    limit = int(Variable.get("min_rows", default="1"))','    conn = BaseHook.get_connection("payments_api")'],120,yc+55,40,56);
arrow([[650,yc+130],[560,yc+60],[500,752]],{strokeWidth:2.6});
arrow([[1100,yc+215],[1330,yc+170],[1345,752]],{stroke:BLUE,strokeWidth:3});
const gy=1900,s=0.44,head=gy-790*s;
person(330,gy,{s,pose:'rest',mood:'neutral',look:1});
person(1170,gy,{s,pose:'think',mood:'happy',look:-1});
cLabel('tuan',285,gy-170,{side:'left'}); cLabel('an',1215,gy-170);
cBubble('passwords go in connections, never in the file.',390,1325,{to:[335,head-6],size:44,maxW:480});
cBubble('the code only knows the name.',1110,1325,{to:[1165,head-6],size:44,maxW:400});
signature();
