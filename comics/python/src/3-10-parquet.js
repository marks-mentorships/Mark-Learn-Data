// size: 1500x2000
// out: comics/python/images/3-10-parquet.png
// kit: tools/comic-kit.js
// Reader gets: a Parquet file keeps the type of every column, so nobody has to guess what is a date or a number.
const cd3=(arr,x,y,sz=38,lh=50)=>arr.forEach((s,i)=>{const b=s.trimStart();text(b,x+(s.length-b.length)*sz*0.55,y+i*lh,sz,'start');});
cCaption('bao wants the confirmed march bookings\nas a file. an does not send a CSV.',130,{size:60,maxW:1400});
highlight(630,1015,830,55);
frame(60,270,1180,600,'editor');
cd3(['con.execute("""','    COPY (','        SELECT booking_id, check_in, nights, amount_vnd','        FROM bookings',"        WHERE status = 'confirmed'","          AND strftime(check_in, '%Y-%m') = '2026-03'",'        ORDER BY booking_id',"    ) TO 'workspace/march.parquet' (FORMAT parquet)",'""")'],90,385,38,54);
rect(20,910,560,330,{stroke:GREY,strokeWidth:2.8});
text('march.csv',300,965,44,'middle',GREY);text('everything is text',300,1025,40,'middle',GREY);
text('B0002,2026-03-01,10,17700000',300,1125,38,'middle',GREY);
rect(610,910,870,330,{strokeWidth:3});text('march.parquet',1045,960,44);
const xs=[715,935,1130,1340];
[['booking_id','varchar'],['check_in','date'],['nights','int64'],['amount_vnd','int64']].forEach(([n,t],i)=>{text(n,xs[i],1012,38);text(t,xs[i],1056,38);});
line(625,1080,1465,1080,{strokeWidth:2.6});[825,1045,1220].forEach(x=>line(x,980,x,1225,{stroke:GREY,strokeWidth:1.8}));
[['B0002','2026-03-01','10','17700000'],['B0005','2026-03-04','1','1230000'],['B0014','2026-03-06','10','8200000']].forEach((r,j)=>r.forEach((c,i)=>text(c,xs[i],1125+j*48,38)));
text('78 rows, confirmed only',1150,1295,42,'middle',GREY);
const gy=1900,s=0.52,head=gy-790*s;
person(170,gy,{s,mood:'happy',look:1});person(1200,gy,{s,mood:'happy',look:-1});
cBubble('78 stays in march. and the dates are real dates?',570,1420,{to:[205,head],size:44,maxW:440});
cBubble('yes. the types travel with the file.',740,1725,{to:[1150,head+40],size:44,maxW:440});
cLabel('bao',170+75*s,gy-300*s);cLabel('an',1200-75*s,gy-300*s,{side:'left'});
signature();
