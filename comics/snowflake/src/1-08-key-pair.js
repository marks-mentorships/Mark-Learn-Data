// size: 1500x2000
// out: comics/snowflake/images/1-08-key-pair.png
// kit: tools/comic-kit.js
// Reader gets: a program signs in as its own service user with a key pair: the private key stays on the machine and snowflake holds only the public key.
cCaption('a scheduled job has no phone to approve a login. it gets its own user and a key pair.',150,{size:60,maxW:1200});
rect(90,500,480,380,{strokeWidth:3.4});line(50,920,610,920);line(90,880,50,920);line(570,880,610,920);
highlight(200,770,260,56);
rect(200,540,260,90,{strokeWidth:2.4});text('learn_svc.p8',330,598,40);
text('private key,',330,720,44);text('never leaves',330,812,44);
rect(920,480,510,440);text('snowflake',1175,555,52);line(950,585,1400,585,{strokeWidth:2});
text('user LEARN_SVC',1175,670,44);text('TYPE = SERVICE',1175,745,44);rect(1040,790,270,80,{strokeWidth:2.4});text('public key',1175,843,42);
arrow([[600,700],[750,665],[900,700]],{stroke:BLUE,strokeWidth:4});text('a signed token',750,625,42);
const gy=1870,s=0.62,head=gy-790*s;
person(300,gy,{s,mood:'happy',look:1});person(1200,gy,{s,mood:'neutral',look:-1});
cLabel('tuan',255,gy-230,{side:'left'});cLabel('an',1245,gy-230);
cBubble('can i use your login for my script?',390,1130,{to:[310,head],size:46,maxW:420});
cBubble('no. LEARN_SVC has its own key and can only read.',1070,1130,{to:[1190,head],size:46,maxW:520});
signature();
