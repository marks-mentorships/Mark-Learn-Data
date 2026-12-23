// size: 1500x2000
// out: comics/streaming/images/5-01-seconds-later.png
// kit: tools/comic-kit.js
// Reader gets: the alert is a stream because a host acts on it at once, and the dashboard stays a daily batch because that is enough.
cCaption('epilogue: a guest cancels. seconds later, the host knows.',140,{size:62});
rect(90,290,520,400,{strokeWidth:5});line(290,320,410,320,{strokeWidth:4});ell(350,650,46,46);
highlight(165,458,370,126);
rect(120,360,460,250,{strokeWidth:2.6});
['listing 28:','booking 1090','was cancelled'].forEach((t,i)=>text(t,350,430+i*66,48));
text('cancelled 11:18:36,',350,737,38,'middle',GREY);text('received 11:18:39 (utc)',350,782,38,'middle',GREY);
frame(830,290,600,410,'browser');
text('revenue, yesterday',1025,339,36,'start');
line(900,590,1360,590);[80,130,100,180,150].forEach((h,i)=>rect(925+i*85,590-h,55,h,{strokeWidth:2.8}));
text('updated once a day, at 6:00',1130,665,38);
rect(560,740,380,90,{strokeWidth:3});text('stream',650,800,46);text('batch',855,800,46);
arrow([[590,740],[600,700],[615,660]]);arrow([[940,785],[1010,760],[1060,710]]);
const gy=1890,s=0.5,head=gy-790*s;
person(200,gy,{s,mood:'happy',look:1});person(750,gy,{s,mood:'happy',look:1});person(1280,gy,{s,mood:'happy',look:-1});
const px=200+44*s,py=gy-318*s;rect(px-6,py-30,40,66,{fill:'#fff',fillStyle:'solid'});
cLabel('bao',235,1660);cLabel('linh',785,1700);cLabel('an',1245,1700,{side:'left'});
cBubble('the host can offer the room again tonight.',290,1000,{to:[205,head],size:44,maxW:400});
cBubble('linh, if you saw revenue five minutes earlier, what would you change?',1090,1000,{to:[1270,head],size:44,maxW:560});
cBubble('nothing. i read it at eight.',750,1290,{to:[745,head],size:44,maxW:420});
signature();
