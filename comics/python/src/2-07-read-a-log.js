// size: 1500x2000
// out: comics/python/images/2-07-read-a-log.png
// kit: tools/comic-kit.js
// Reader gets: open a file with "with", read it one line at a time, and it closes itself.
const code=(src,x,y,size,lh)=>src.split('\n').forEach(l=>{if(!l){y+=lh/2;return;}const t=l.trimStart();
  text(t,x+(l.length-t.length)*size*0.5,y,size,'start');y+=lh;});

cCaption('tuan asks how often a payment failed. the answer is in 200 lines of log.',130,{size:60,maxW:1200});
text('app.log',60,290,42,'start');
rect(50,310,1400,350);
lines(['2026-01-05 08:06:17 INFO booking saved booking=B0020','...','2026-01-05 10:19:37 ERROR payment timeout booking=B0578','2026-01-05 13:37:30 ERROR payment timeout booking=B0410','...'],90,370,40,60);
frame(50,690,1400,390,'editor');
code(`counts = {}
with open("data/app.log", encoding="utf-8") as f:
    for line in f:
        level = line.split()[2]
        counts[level] = counts.get(level, 0) + 1
print(counts)`,90,810,40,48);
text('with: closes the file at the end',1420,810,38,'end',GREY);
text('split()[2]: the third word',1420,950,38,'end',GREY);
highlight(560,1140,228,56);
rect(50,1100,780,130);text("{'INFO': 171, 'WARNING': 21, 'ERROR': 8}",90,1180,42,'start');
const gy=1900,s=0.43,head=gy-790*s;
person(250,gy,{s,look:1});person(1250,gy,{s,mood:'happy',look:-1});
cBubble('how many payments timed out?',370,1370,{to:[255,head-4],size:46,maxW:440});
cBubble('eight. i did not read a single line myself.',1120,1290,{to:[1245,head-4],size:46,maxW:440});
cLabel('tuan',290,1810);cLabel('an',1210,1810,{side:'left'});
signature();
