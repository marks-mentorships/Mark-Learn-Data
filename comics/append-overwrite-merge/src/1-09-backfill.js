// size: 1500x2000
// out: comics/append-overwrite-merge/images/1-09-backfill.png
// kit: tools/comic-kit.js
// kit: comics/append-overwrite-merge/kit.js
// Reader gets: a backfill runs the job again for days in the past. With an idempotent job March stays at 79 bookings, with append it becomes 158.
cCaption('what if the prices of march were wrong?\nrun the same job again for all 31 days.',150,{size:64,maxW:1400});
const n=[3,4,0,5,4,2,4,3,0,1,3,1,3,2,4,1,3,1,2,2,5,1,6,3,1,1,5,2,4,2,1],cx=60,cy=400,cw=197,ch=122;
text('march 2020: bookings made on each day',750,315,46);
['mon','tue','wed','thu','fri','sat','sun'].forEach((d,i)=>text(d,cx+i*cw+cw/2,cy-14,40,'middle',GREY));
n.forEach((c,i)=>{const p=i+6,x=cx+(p%7)*cw,y=cy+Math.floor(p/7)*ch;rect(x+5,y+5,cw-10,ch-10,{strokeWidth:2.8,roughness:1.1});
  text(String(i+1),x+20,y+44,38,'start',GREY);text(String(c),x+cw*0.6,y+88,66,'middle',c?INK:GREY);});
text('a backfill: run a job again for past days',610,470,46);
text('no bookings on 3 and 9 march',950,1085,44,'middle',GREY);
line(750,1185,750,1500,{strokeWidth:2,stroke:GREY});
text('append',395,1240,54);highlight(165,1272,460,112);text('79 + 79 = 158',395,1355,64);lines(['bookings. each one','is counted twice'],395,1430,46,58,'middle');
text('overwrite or merge',1105,1240,54);text('79',1105,1355,80);text('bookings, now with',1105,1430,46);text('the right prices',1105,1488,46);
const gy=1880,s=0.4;
person(1250,gy,{s,mood:'happy',look:-1});cLabel('tuan',1210,1830,{side:'left'});
cBubble('i give the job one day at a time. and if i run march again, it is still 79.',610,1690,{to:[1200,gy-660*s],size:46,maxW:640});
signature();
