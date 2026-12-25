// size: 1500x2000
// out: comics/lake-warehouse-lakehouse/images/1-02-the-warehouse-asks-first.png
// kit: tools/comic-kit.js
// kit: comics/lake-warehouse-lakehouse/kit.js
// Reader gets: a warehouse usually wants the columns and their types before the first row comes in. this is called schema-on-write.
cCaption('an tries a warehouse first.\nit asks what the columns are.',140,{size:62,maxW:1100});
cyl(560,320,880,1080);text('warehouse',1000,590,54);
text('bookings',600,682,48,'start');
highlight(602,712,796,118);
rect(600,710,800,460,{strokeWidth:3});line(600,832,1400,832,{strokeWidth:3});
[[750,'id','integer','end'],[790,'created_at','timestamp','start'],[1380,'amount_vnd','integer','end']].forEach(([x,n,t,a])=>{text(n,x,762,44,a);text(t,x,814,38,a,GREY);});
[['237','2020-04-07 07:47','3,700,000'],['238','2020-04-07 10:09','400,000'],['239','2020-04-07 17:14','3,800,000']].forEach((r,i)=>{const y=912+i*92;
  text(r[0],750,y,42,'end');text(r[1],790,y,40,'start');text(r[2],1380,y,42,'end');});
text('...',1000,1150,44,'middle',GREY);
// two rows at the door
lFile(40,760,400,190,['240','2020-04-07 18:20','1,750,000'],{size:40});
arrow([[450,855],[500,855],[548,855]],{strokeWidth:3.4});
lFile(40,1080,400,190,['241','7 april','about 3 million'],{size:40});
arrow([[450,1175],[520,1185],[525,1260],[455,1290]],{strokeWidth:3.4});
line(530,1130,590,1220,{strokeWidth:5});line(590,1130,530,1220,{strokeWidth:5});
text('sent back',240,1335,44);
const gy=1880,s=0.6,head=gy-790*s;
person(280,gy,{s,mood:'happy',look:1});cLabel('an',280-75*s,gy-200*s,{side:'left'});
cBubble('some work first. but then every row has the same shape.',850,1625,{to:[335,head+60],size:48,maxW:600});
text('usually columns first, rows later: schema-on-write',850,1880,40,'middle',GREY);text('the row that is sent back is made up',760,1945,40,'middle',GREY);
signature();
