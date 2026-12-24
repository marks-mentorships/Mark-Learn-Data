// size: 1500x2000
// out: comics/four-data-jobs/images/1-07-same-query-four-worries.png
// kit: tools/comic-kit.js
// kit: comics/four-data-jobs/kit.js
// Reader gets: all four jobs use SQL and Python, but they check different things: did it arrive, is each row there once, does it answer the question, and does the training row know the future (data leakage).
cCaption('all four run the same query.\neach one worries about something else.',140,{size:62});
frame(400,325,700,330,'editor');text('a query: a question in SQL',565,373,38,'start');
lines(['SELECT id, created_at, state','FROM clean_bookings','WHERE user_id = 5','ORDER BY id;'],435,450,45,57);
arrow([[750,665],[753,690],[750,722]],{strokeWidth:3.4});
const ty=735,rh=100;
highlight(396,ty+rh*6+8,708,rh-16);
fTable(390,ty,[['id',100,'end'],['created_at',345],['state',275]],[[11,'2019-11-28 22:13','cancelled'],[44,'2020-01-04 10:30','checked_out'],[148,'2020-03-02 12:56','checked_out'],[151,'2020-03-04 12:45','checked_out'],[253,'2020-04-14 22:33','checked_out'],[360,'2020-06-06 12:39','confirmed']],{size:38,rh});
line(390,ty+rh*6,1125,ty+rh*6,{strokeWidth:3,strokeLineDash:[14,12],roughness:0.6});text('1 may',1140,ty+rh*6+14,40,'start',GREY);
const s=0.52,g1=975,g2=1785;
person(185,g1,{s,mood:'neutral',look:1});person(1315,g1,{s,mood:'unsure',look:-1});
person(185,g2,{s,mood:'neutral',look:1});person(1315,g2,{s,mood:'unsure',look:-1});
lines(['is each id','there only','once?'],60,400,48,62);arrow([[270,520],[350,640],[470,755]],{strokeWidth:3});
lines(['booking 11 is','cancelled.','does it count?'],1130,400,46,62);arrow([[1190,545],[1170,700],[1060,860]],{strokeWidth:3});
lines(['did the','newest row','arrive?'],60,1165,48,62);arrow([[255,1290],[320,1340],[392,1385]],{strokeWidth:3});
lines(['on 1 may this','row was not','there yet.'],1135,1150,48,62);arrow([[1300,1295],[1270,1375],[1118,1392]],{strokeWidth:3});
[['vy','analytics engineer',205,g1],['an','data analyst',1315,g1]].forEach(([a,b,x,g])=>{text(a,x,g+52,44);text(b,x,g+100,38);});
text('tuan, data engineer',60,g2+55,42,'start');text('huy, data scientist',1440,g2+55,42,'end');
lines(['huy tests a guess for 1 may.','a model that has seen later rows','does well in this test','and worse on new guests.','this is called data leakage.'],W/2,1540,42,60,'middle',GREY);
signature();
