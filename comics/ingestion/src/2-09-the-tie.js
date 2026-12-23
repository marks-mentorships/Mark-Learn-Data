// size: 1500x2000
// out: comics/ingestion/images/2-09-the-tie.png
// kit: tools/comic-kit.js
// Reader gets: ask for changes from the watermark on, not after it, because another row can share that same second.
cCaption('booking 501 has the same second as the watermark. it showed up a day later.',150,{size:58});
const ay=730,wx=560;
arrow([[80,ay],[1420,ay]]); text('updated_at',1420,ay+60,42,'end',GREY);
line(wx,318,wx,ay+20,{strokeWidth:5}); text('watermark',wx,298,46);
const slip=(n,cx,y)=>{rect(cx-70,y,140,66,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});text(n,cx,y+48,42);};
slip('498',wx,ay-90); slip('499',wx,ay-165); slip('500',wx,ay-240); slip('501',wx,ay-370);
ell(wx,ay-337,230,110,{stroke:BLUE,strokeWidth:3.6});
slip('502',1050,ay-90);
text('23:59:30',wx,ay+75,44); line(1050,ay-15,1050,ay+15); text('00:10',1050,ay+75,44);
highlight(512,975,408,62);
text('later than (>): 64 rows, 501 is lost',110,920,46,'start');
line(1020,883,1064,927,{strokeWidth:5}); line(1064,883,1020,927,{strokeWidth:5});
text('from then on (>=):',110,1020,46,'start'); text('68 rows, 501 is in',520,1020,46,'start');
curve([[1015,1000],[1035,1025],[1080,970]],{strokeWidth:5});
text('the API: updated_since=2020-01-10T23:59:30Z means >=',W/2,1095,40,'middle',GREY);
const gy=1890,s=0.45,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});
person(1270,gy,{s,mood:'happy',look:-1});
cLabel('an',190,gy-160,{side:'left'}); cLabel('tuan',1310,gy-160,{size:40});
cBubble('then 498, 499 and 500 come twice.',400,1310,{to:[240,head],size:46,maxW:420});
cBubble('a row twice can be fixed. a lost row can\u2019t.',1080,1290,{to:[1260,head],size:46,maxW:450});
signature();
