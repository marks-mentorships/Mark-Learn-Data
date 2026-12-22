// size: 1500x2000
// out: comics/dbt/images/1-07-raw-data-lands.png
// kit: tools/comic-kit.js
// Reader gets: raw tables arrive in the warehouse before dbt starts, loaded by something else, and nobody cleans them on the way.
cCaption('before dbt can transform anything, the raw data has to be there',140,{size:60,maxW:1200});
const a=frame(80,270,1340,395,'terminal');
lines(['$ python scripts/ingest_raw.py','Ingesting into database/dev.duckdb','  raw_users: 4 rows','  raw_bookings: 5 rows','  raw_payments: 4 rows','Done.'],120,a+50,40,51);
text('raw_bookings',60,732,44,'start');
const tx=[60,180,370,600,900,1200],ty=755,rh=62;
highlight(65,ty+rh*3+4,1130,54);
rect(60,ty,1140,rh*6,{strokeWidth:2.8});
[1,2,3,4,5].forEach(i=>line(60,ty+rh*i,1200,ty+rh*i,{strokeWidth:i===1?2.6:1.6}));
tx.slice(1,5).forEach(x=>line(x,ty,x,ty+rh*6,{strokeWidth:2}));
[['id','user_id','listing_id','created_at','status'],['42','3','2','2020-01-03','completed'],['43','12','8','2020-01-04','paid'],['44','5','2','2020-01-04','pending'],['45','7','3','2020-01-05','cancelled'],['46','12','8','2020-01-05','paid']]
  .forEach((r,j)=>r.forEach((c,i)=>text(c,(tx[i]+tx[i+1])/2,ty+rh*j+44,40)));
const gy=1890,s=0.48,head=gy-790*s;
person(250,gy,{s,pose:'rest',mood:'happy',look:1});
person(1270,gy,{s,pose:'rest',mood:'happy',look:-1});
rc.getDefaultOptions().curveFitting=1; // draw ovals at full size, so the bubble tail joins the outline
cBubble('five bookings to practise on. i copy them as they are.',400,1290,{to:[255,head],size:42,maxW:500});
cBubble('perfect. cleaning is my part.',1110,1290,{to:[1265,head],size:42,maxW:400});
cLabel('tuan',250-70*s,gy-380*s,{side:'left'});
cLabel('an',1270+70*s,gy-380*s);
signature();
