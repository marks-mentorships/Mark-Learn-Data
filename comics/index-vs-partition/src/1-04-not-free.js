// size: 1500x2000
// out: comics/index-vs-partition/images/1-04-not-free.png
// kit: tools/comic-kit.js
// kit: comics/index-vs-partition/kit.js
// Reader gets: an index is not free: every new booking is also written into every index, so the same load took 1.9 seconds without extra indexes and 12 seconds with four.
cCaption('so an index on every column? then each new\nbooking is written into every list too.',150,{size:62,maxW:1440});
text('a new booking',215,508,46);
highlight(68,548,294,384);
rect(60,540,310,400,{strokeWidth:3.4});lines(['id 360','guest 5','home 19','jun 6, 12:39','confirmed'],90,613,42,72);
// five places to write it, each in its own order. only values that were there before booking 360; the last item is the place of the new value
const row=[['the table',['358','359','360'],[790,960,1130],2],['index on user_id',['4','5','6'],[790,960,1130],1],['index on listing_id',['18','19','20'],[790,960,1130],1],
 ['index on created_at',['jun 5, 22:27','jun 6, 11:11','jun 6, 12:39'],[690,960,1240],2],['index on state',['checked_in','checked_out','confirmed'],[690,960,1240],2]];
row.forEach(([n,v,xs,at],i)=>{const y=370+i*160;text(n,570,y+30,40,'start');
  rect(570,y+50,860,76,{strokeWidth:3});v.forEach((t,k)=>text(t,xs[k]+(xs[0]===690?20:40),y+103,k===at?46:38,'middle',k===at?INK:GREY));
  arrow([[378,740],[440,740+(y+88-740)*0.4],[500,y+88],[560,y+88]],{strokeWidth:3});});
text('add 1 million more:',70,1290,48,'start');
[['no extra index',1.9,'1.9 s',1330],['four extra indexes',12,'12 s',1430]].forEach(([n,v,t,y])=>{text(n,70,y+55,44,'start');
  rect(500,y+8,v*62,66,{strokeWidth:3,fill:INK,fillStyle:'hachure',hachureGap:12,fillWeight:2,roughness:0.8});text(t,500+v*62+25,y+58,50,'start');});
text('measured on one laptop, 10 million made-up bookings',1440,1290,38,'end',GREY);
const gy=1890,s=0.41,head=gy-790*s;
person(1190,gy,{s,mood:'happy',look:-1});cLabel('tuan',1225,1770);
cBubble('so i keep only the ones we really use.',640,1720,{to:[1150,head+30],size:48,maxW:480});
signature();
