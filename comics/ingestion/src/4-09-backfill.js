// size: 1500x2000
// out: comics/ingestion/images/4-09-backfill.png
// kit: tools/comic-kit.js
// Reader gets: to load an old period again, cut it into windows that meet exactly, so nothing is missed and nothing comes twice.
cCaption('an fixed a bug. the old days must be loaded again. that is a backfill.',130,{size:60,maxW:1150});
const xs=[120,540,960,1380];
[0,1,2].forEach(i=>rect(xs[i],420,420,150));
['32','198','270'].forEach((n,i)=>text(n+' bookings',xs[i]+210,512,44));
['2019-12-30','2020-01-03','2020-01-07','2020-01-11'].forEach((d,i)=>{line(xs[i],570,xs[i],600);text(d,xs[i],648,38);});
highlight(858,695,175,68);
text('32 + 198 + 270 = 500',750,745,52);
ell(960,570,70,90,{stroke:BLUE,strokeWidth:3.6});
// zoom on the border
text('zoom: the border at 2020-01-07',750,840,40,'middle',GREY);
rect(150,880,540,130); rect(810,880,540,130);
text('left block',420,960,40); text('right block',1080,960,40);
ell(690,945,46,46,{fill:'#fff',fillStyle:'solid',strokeWidth:5});
ell(810,945,46,46,{fill:INK,fillStyle:'solid'});
text('not included',600,1070,40); text('included',900,1070,40);
rect(230,1120,1040,100,{strokeWidth:2.4});
text('updated_since <= updated_at < updated_until',750,1185,40);
const gy=1880,s=0.55,head=gy-790*s;
person(330,gy,{s,mood:'happy',look:1});
cBubble('one window fails? i repeat one window, not all of it.',890,1430,{to:[350,head],size:48,maxW:520});
cLabel('an',330-70*s,gy-380*s,{side:'left'});
signature();
