// size: 1500x2000
// out: comics/ingestion/images/3-03-keep-the-latest.png
// kit: tools/comic-kit.js
// Reader gets: you can keep every version in a raw log and build a clean table with only the newest version of each booking.
const w3=(s,size)=>{const t=text(s,0,-100,size,'start');const w=t.getComputedTextLength();t.remove();return w;};
document.fonts.load('40px hand').then(()=>{
cCaption('first way out: keep every version, show only the newest.',150,{size:62});
text('raw_bookings_log',130,315,44,'start');
const cols=[180,400,700],row=(r,y,c=INK)=>r.forEach((v,j)=>text(v,cols[j],y,40,'start',c));
rect(130,340,900,280);line(130,405,1030,405,{strokeWidth:2.4});
row(['id','status','updated_at'],387,GREY);
row(['401','paid','2020-01-09 08:30'],465);row(['502','pending','2020-01-11 00:10'],530);row(['401','cancelled','2020-01-11 01:00'],595);
arrow([[580,630],[585,690]]);
const cy=frame(130,700,900,470,'editor');
['SELECT *','FROM raw_bookings_log','QUALIFY row_number() OVER ('].forEach((l,i)=>text(l,170,cy+60+i*58,40,'start'));
text('PARTITION BY id',210,cy+234,40,'start');text('ORDER BY updated_at DESC',210,cy+292,40,'start');text(') = 1;',170,cy+350,40,'start');
arrow([[1070,cy+215],[820,cy+222],[210+w3('PARTITION BY id',40)+20,cy+222]],{strokeWidth:2.4});
lines(['one pile','per booking'],1090,cy+205,44,54);
arrow([[1070,cy+345],[700,cy+345],[170+w3(') = 1;',40)+20,cy+338]],{strokeWidth:2.4});
lines(['keep the','top slip'],1090,cy+340,44,54);
arrow([[700,1180],[705,1285]]);
text('stg_bookings',330,1275,44,'start');
highlight(360,1372,420,62);
rect(330,1300,500,210);line(330,1365,830,1365,{strokeWidth:2.4});
[['id','status',1347,GREY],['401','cancelled',1418,INK],['502','pending',1483,INK]].forEach(([a,b,y,c])=>{text(a,380,y,40,'start',c);text(b,580,y,40,'start',c);});
const gy=1900,s=0.5,head=gy-790*s;
person(230,gy,{s,mood:'happy',look:1});
cLabel('an',180,1760,{side:'left'});
cBubble('the log may grow. people query the clean table.',820,1710,{to:[300,1575],size:46,maxW:560});
signature();
});
