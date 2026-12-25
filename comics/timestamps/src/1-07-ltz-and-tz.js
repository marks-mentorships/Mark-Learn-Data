// size: 1500x2000
// out: comics/timestamps/images/1-07-ltz-and-tz.png
// kit: tools/comic-kit.js
// kit: comics/timestamps/kit.js
// Reader gets: LTZ (local time zone) keeps the moment and shows it in the time zone of whoever asks. TZ keeps the moment and its offset, such as +07. but +07 is not a place.
cCaption('LTZ answers on your clock.\nTZ answers on the clock it came from.',130,{size:62});
line(80,470,1420,470,{strokeWidth:4});tsPin(750,470,1.3);text('booking 44, 03:30 UTC',830,360,48,'start');
const box=(x,n,full,keep,a,b)=>{rect(x,590,650,680,{strokeWidth:3.2});text(n,x+40,675,80,'start');text(full,x+610,668,42,'end',GREY);
  text('keeps: '+keep,x+40,750,48,'start');line(x,790,x+650,790,{strokeWidth:2.4});
  [['an, in Hanoi, sees',a,850],['linh, in New York, sees',b,1070]].forEach(([w,v,y])=>{text(w,x+40,y,42,'start',GREY);text(v,x+40,y+85,66,'start');});};
arrow([[735,480],[600,530],[440,580]],{strokeWidth:3});arrow([[765,480],[900,530],[1060,580]],{strokeWidth:3});
highlight(105,1092,358,90);
box(80,'LTZ','local time zone','the moment','4 jan 10:30','3 jan 22:30');box(770,'TZ','with time zone','the moment, +07','4 jan 10:30 +07','4 jan 10:30 +07');
text('New York moves its clocks: -05 in winter, -04 in summer.',W/2,1345,48);
const gy=1850,s=0.55,head=gy-790*s;
person(170,gy,{s,look:1,mood:'neutral'});person(1330,gy,{s,look:-1,mood:'happy'});
cBubble('so +07 means Hanoi?',650,1490,{to:[215,head+55],size:48,maxW:500});
cBubble('or Bangkok, or Jakarta.\n+07 is not a place.',800,1735,{to:[1285,head+85],size:46,maxW:600});
cLabel('linh',215,gy-90,{size:44});cLabel('an',1285,gy-20,{size:44,side:'left'});
signature();
