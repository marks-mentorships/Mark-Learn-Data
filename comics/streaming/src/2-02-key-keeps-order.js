// size: 1500x2000
// out: comics/streaming/images/2-02-key-keeps-order.png
// kit: tools/comic-kit.js
// Reader gets: order is only promised inside one partition, and messages with the same key go to the same partition, as long as the hash and the partition count stay the same.
const up=(y)=>y-55;
cCaption('order is a promise inside one partition only. so all events of a booking need the same one.',110,{size:60,maxW:1440});
const bw=150,x0=330;
const row=(y0,p,cards,grey)=>{const y=up(y0);text('partition '+p,x0-30,y+58,38,'end');
  for(let i=0;i<4;i++){const c=cards[i],x=x0+i*bw;
    rect(x,y,bw,90,{strokeWidth:c?3.2:2,stroke:c||!grey?INK:'#aaa',roughness:1});
    if(c){text(c,x+bw/2,y+40,38);text('1116',x+bw/2,y+78,38);}
    text(String(i),x+bw/2,y+128,38,'middle',GREY);}};
text('dealt out in turn',80,up(330),48,'start');
row(355,0,{1:'created'}); row(500,1,{3:'paid'}); row(645,2,{});
rect(1120,up(440),230,150); line(1120,up(480),1350,up(480),{strokeWidth:2}); text('?',1235,up(566),80);
text('which came first?',1235,up(650),40);
arrow([[x0+4*bw+10,up(400)],[1020,up(440)],[1110,up(480)]],{strokeWidth:2.6});
arrow([[x0+4*bw+10,up(545)],[1020,up(540)],[1110,up(530)]],{strokeWidth:2.6});
highlight(212,up(878),696,56);
text('producer.produce("bookings",',150,up(855),40,'start');
text('    key=str(event["booking_id"]).encode(), value=value)',150,up(920),40,'start');
text('key = booking_id',80,up(1020),48,'start');
text('same key, same partition',1420,up(1020),40,'end',GREY);
row(1045,0,{},true); row(1190,1,{},true); row(1335,2,{0:'created',3:'paid'},true);
const gy=1900,s=0.5,head=gy-790*s;
person(170,gy,{s,pose:'think',mood:'unsure',look:1}); person(1330,gy,{s,mood:'happy',look:-1});
cLabel('an',215,gy-190); cLabel('tuan',1285,gy-190,{side:'left'});
cBubble('paid before it was booked?',770,1525,{to:[215,head+30],size:44,maxW:700});
cBubble('give each event a key. i will send them all again.',750,1775,{to:[1270,head+70],size:44,maxW:520});
signature();
