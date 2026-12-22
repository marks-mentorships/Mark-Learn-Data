// size: 1500x2000
// out: comics/spark/images/4-10-buckets.png
// kit: tools/comic-kit.js
// Reader gets: if both tables are saved in the same number of buckets by the join key, later joins need no shuffle.
cCaption('bao asks for that join every morning. so an puts the rows into buckets once, when she saves.',130,{size:60,maxW:1500});
rect(70,270,900,370,{strokeWidth:3});
lines(['bookings.write \\','    .bucketBy(5, "id") \\','    .sortBy("id") \\','    .format("parquet") \\','    .saveAsTable("bookings_bucketed")'],110,335,40,62);
lines(['same for payments,','by booking_id'],1010,430,44,60,'start',GREY);
const row=(y,vals)=>vals.forEach((v,i)=>{const x=90+i*270;rect(x,y,240,110,{strokeWidth:3});text(v,x+120,y+72,46,'middle',v==='...'?GREY:INK);});
text('bookings_bucketed',90,710,44,'start');
[0,1,2,3,4].forEach(i=>{text(String(i),210+i*270,765,42,'middle',GREY);line(210+i*270,885,210+i*270,945,{strokeWidth:2.8});});
row(775,['...','44, 45','43','...','...']);
row(945,['...','44','43','...','...']);
text('payments_bucketed',90,1110,44,'start');
highlight(408,1148,300,64);
text('no Exchange in the join\u2019s plan',750,1195,50);
const gy=1900,s=0.45,head=gy-790*s;
person(300,gy,{s,pose:'think',look:1}); person(1180,gy,{s,mood:'happy',look:-1});
cLabel('bao',250,gy-160,{side:'left'}); cLabel('an',1230,gy-160);
cBubble('why didn\u2019t we always do that?',390,1350,{to:[305,head],size:44,maxW:440});
cBubble('saving is slower. it pays off when you join often.',1050,1350,{to:[1175,head],size:44,maxW:700});
signature();
