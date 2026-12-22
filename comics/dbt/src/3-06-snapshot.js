// size: 1500x2000
// out: comics/dbt/images/3-06-snapshot.png
// kit: tools/comic-kit.js
// Reader gets: a snapshot keeps the old version of a row and the new one, each with the dates when it was true.
cCaption('merge forgets the past.\na snapshot keeps it.',170);
frame(120,320,1260,170,'terminal');
text('$ dbt snapshot',160,450,44,'start');text('run every night',1340,450,40,'end',GREY);
text('snapshots.bookings_snapshot',750,575,44);
const tx=[60,350,620,1030,1440];
highlight(70,690,1360,80);
rect(60,610,1380,240,{strokeWidth:2.8});
line(60,690,1440,690,{strokeWidth:2.6});line(60,770,1440,770,{strokeWidth:1.8,stroke:GREY});
tx.slice(1,4).forEach(x=>line(x,610,x,850,{strokeWidth:2}));
[['booking_id','status','dbt_valid_from','dbt_valid_to'],['43','paid','2020-01-08','2020-01-09'],['43','completed','2020-01-09','NULL']]
  .forEach((r,j)=>r.forEach((c,i)=>text(c,(tx[i]+tx[i+1])/2,664+j*80,42)));
ell(1235,810,170,72,{stroke:BLUE,strokeWidth:3.4});
text('NULL = still true now',750,935,40,'middle',GREY);
text('first snapshot: 2020-01-08',750,995,40,'middle',GREY);
text("check_cols=['status']: add a row when status changes",750,1055,40,'middle',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(290,gy,{s,pose:'think',mood:'unsure',look:1});
person(1190,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('was khoa\u2019s booking completed on the 8th?',420,1270,{to:[295,head],size:46,maxW:440});
cBubble('no, still paid then. completed came on the 9th.',1070,1270,{to:[1185,head],size:46,maxW:440});
cLabel('linh',290-70*s,gy-380*s,{side:'left'});
cLabel('an',1190+70*s,gy-380*s);
signature();
