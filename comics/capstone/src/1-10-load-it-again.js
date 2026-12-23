// size: 1500x2000
// out: comics/capstone/images/1-10-load-it-again.png
// kit: tools/comic-kit.js
// Reader gets: with a guard on updated_at, an old version never replaces a newer one, so any day can be loaded twice.
cCaption('an loads 4 january a second time. will booking 44 go back to pending?',140,{size:60,maxW:1150});
const ty=frame(40,300,1420,220,'terminal');
text('$ uv run python -m pipeline.ingest_bookings --day 2020-01-04',80,ty+60,38,'start');
text('2020-01-04: 17 bookings changed',80,ty+115,38,'start');
// the door
rect(470,580,990,540,{strokeWidth:6});text('raw.bookings',965,650,48);ell(1420,850,30,30,{fill:INK,fillStyle:'solid'});
rect(590,700,700,90);text('44, paid, updated 5 jan',915,760,42);
curve([[1205,745],[1222,765],[1258,722]],{strokeWidth:5,roughness:0.8});
highlight(500,942,920,62);
rect(490,920,950,108);text('where excluded.updated_at >= bookings.updated_at',965,986,38);
rect(30,690,400,200);text('44, pending,',230,765,42);text('updated 4 jan',230,825,42);
line(190,920,270,1000,{strokeWidth:6});line(270,920,190,1000,{strokeWidth:6});
text('first week loaded: 105 bookings, one row each',W/2,1190,42,'middle',GREY);
const gy=1900,s=0.45,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});person(1150,gy,{s,mood:'happy',look:-1});
text('linh',230,gy+75,46);text('an',1150,gy+75,46);
cBubble('same rows. same number. nothing breaks.',1060,1360,{to:[1148,head],size:44,maxW:530});
cBubble('what if you press the button twice?',340,1360,{to:[240,head],size:44,maxW:420});
signature();
