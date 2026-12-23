// size: 1500x2000
// out: comics/capstone/images/3-10-the-quarter.png
// kit: tools/comic-kit.js
// Reader gets: with all 91 days loaded, both old numbers and the agreed one come from the same table, and everyone can see why they differ.
cCaption('then an loads the whole quarter',150,{size:64,maxW:1150});
const ty=frame(40,260,1420,390,'terminal');
text('$ uv run python -m pipeline.backfill \\',80,ty+55,40,'start');text('--from 2020-01-01 --to 2020-03-31',120,ty+110,40,'start');
lines(['...','Done. PASS=18 WARN=0 ERROR=0 SKIP=0','91 days loaded'],80,ty+170,40,58);
highlight(975,776,370,70);
[['marketing','1200000.00',270],['sales','1350000.00',710],['agreed','1200000.00',1160]].forEach(([h,v,x])=>{text(h,x,730,46,'middle',GREY);text(v,x,830,56);});
line(80,755,1420,755);
text('the difference: 150,000.00 of pending bookings, not paid yet',750,925,42,'middle',GREY);
const gy=1880,s=0.45,head=gy-790*s;
person(250,gy,{s,mood:'happy',look:1});person(720,gy,{s,mood:'happy'});person(1120,gy,{s,mood:'happy',look:-1});
text('bao',250,gy+75,46);text('an',720,gy+75,46);text('hoa',1120,gy+75,46);
cBubble('my number was the hope.',290,1095,{to:[252,head],size:46,maxW:380});
cBubble('and mine was the money.',1150,1170,{to:[1120,head],size:46,maxW:380});
cBubble('revenue is the money. agreed?',730,1325,{to:[722,head],size:42,maxW:360});
signature();
