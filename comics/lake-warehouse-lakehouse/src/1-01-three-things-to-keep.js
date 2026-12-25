// size: 1500x2000
// out: comics/lake-warehouse-lakehouse/images/1-01-three-things-to-keep.png
// kit: tools/comic-kit.js
// kit: comics/lake-warehouse-lakehouse/kit.js
// Reader gets: data comes in different shapes: a table with columns, a log with lines of text, and photos. first ask what you want to keep, then where.
cCaption('linh wants to keep three things. where does each one go?',140,{size:64,maxW:1200});
text('bookings',90,360,50,'start');
lTable(90,385,[['id',110,'end'],['created_at',290],['amount_vnd',270,'end']],[[237,'2020-04-07','3,700,000'],[238,'2020-04-07','400,000'],[239,'2020-04-07','3,800,000']],{size:42,rh:66});
text('app logs, very long',870,360,50,'start');
[24,12,0].forEach(d=>rect(870+d,410-d,530,265,{strokeWidth:2.4,fill:'#fff',fillStyle:'solid',roughness:1}));
lines(['07:44 app opened','07:45 search: beach','07:47 payment: slow','...'],900,470,42,60);
text('room photos',90,785,50,'start');
// a room: window, bed with a pillow
[24,12,0].forEach(d=>rect(90+d,830-d,460,265,{strokeWidth:d?2.2:3,fill:'#fff',fillStyle:'solid',roughness:1}));line(90,1045,550,1045,{strokeWidth:2.2});
rect(130,858,130,105,{strokeWidth:2.6});line(195,858,195,963,{strokeWidth:2});line(130,910,260,910,{strokeWidth:2});
rect(290,985,220,65,{strokeWidth:2.8,fill:'#fff',fillStyle:'solid'});line(290,915,290,1078,{strokeWidth:3.4});line(510,975,510,1078,{strokeWidth:3.4});rect(302,950,75,34,{strokeWidth:2.4});
highlight(860,850,190,210);text('?',955,1022,210);
arrow([[610,985],[720,972],[835,962]],{strokeWidth:3});arrow([[1140,700],[1110,775],[1045,840]],{strokeWidth:3});
arrow([[700,670],[790,750],[870,838]],{strokeWidth:3});
const gy=1825,s=0.49,head=gy-790*s;
person(250,gy,{s,mood:'happy',look:1});person(750,gy,{s,mood:'happy'});person(1250,gy,{s,mood:'neutral',look:-1});
cBubble('a lake takes all three.',400,1236,{to:[256,head-4],size:48,maxW:340});
cBubble('only one of them is a table.',1110,1236,{to:[1244,head-4],size:48,maxW:420});
text('tuan, engineer',250,1885,44);text('linh, founder',750,1885,44);text('an, analyst',1250,1885,44);
text('the log and the photo are made up',480,1955,38,'middle',GREY);
signature();
