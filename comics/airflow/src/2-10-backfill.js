// size: 1500x2000
// out: comics/airflow/images/2-10-backfill.png
// kit: tools/comic-kit.js
// Reader gets: A backfill re-runs a chosen range of past days, and it is safe only if a re-run replaces its day instead of adding to it.
cCaption('a bug! april 14 to 16 counted cancelled bookings. the fix is easy. the past is not.',120,{size:56,maxW:1360});
rect(50,270,680,560); line(50,350,730,350);
text('Run Backfill - nightly_revenue',390,325,40);
[['From','2026-04-14',385],['To','2026-04-16',485]].forEach(([k,v,y])=>{text(k,90,y+50,40,'start');rect(230,y,460,72,{strokeWidth:2.4});text(v,460,y+50,40);});
text('Reprocess Behavior:',90,625,40,'start');
ell(115,672,32,32); ell(115,672,14,14,{fill:INK,fillStyle:'solid'}); text('All Runs',150,686,40,'start');
rect(240,725,300,76); text('Run Backfill',390,778,44);
highlight(780,372,200,210);
text('day',880,325,40,'middle',GREY); text('bookings counted',1210,325,40,'middle',GREY);
line(780,348,1440,348);
[['apr 14','10,240','9,870'],['apr 15','10,110','9,760'],['apr 16','9,980','9,640']].forEach(([d,a,b],i)=>{const y=420+i*70;
  text(d,880,y,44);text(a,1120,y,42,'middle',GREY);line(1055,y-14,1185,y-16,{strokeWidth:3});text(b,1320,y,44);});
text('re-run replaces the day',780,690,42,'start');
line(1320,675,1340,697,{strokeWidth:6}); line(1340,697,1385,645,{strokeWidth:6});
text('re-run adds rows',780,775,42,'start');
line(1325,740,1375,785,{strokeWidth:6}); line(1375,740,1325,785,{strokeWidth:6});
const yc=frame(100,875,1300,260,'terminal','the same thing as a command');
lines(['airflow backfill create --dag-id nightly_revenue \\','  --from-date 2026-04-14 --to-date 2026-04-16 \\','  --reprocess-behavior completed'],150,yc+55,40,54);
const gy=1900,s=0.47,head=gy-790*s;
person(300,gy,{s,pose:'rest',mood:'unsure',look:1});
person(1200,gy,{s,pose:'wave',mood:'happy',look:-1});
cLabel('linh',250,gy-185,{side:'left'}); cLabel('an',1250,gy-185);
cBubble('can you fix the old days too?',370,1300,{to:[305,head-6],size:46,maxW:400});
cBubble('three days, three runs. each one replaces its own day.',1090,1300,{to:[1195,head-6],size:46,maxW:520});
signature();
