// size: 1500x2000
// out: comics/streaming/images/4-09-check-the-stream.png
// kit: tools/comic-kit.js
// Reader gets: compute the same numbers once with a batch and compare, because it finds mistakes that no alert will show.
cCaption('tuan built a quick streaming job of his own. an checks it with one plain query at night.',140,{size:60,maxW:1400});
text('mismatches',60,385,44,'start');
rect(60,410,1040,390,{strokeWidth:3});line(60,500,1100,500,{strokeWidth:2.6});
[350,725].forEach(x=>line(x,410,x,800,{strokeWidth:1.8,stroke:GREY}));
[['window_start','stream_revenue','batch_revenue'],['09:30','41,450,000','42,650,000'],['11:00','NULL','33,100,000'],['11:30','450,000','NULL']]
 .forEach((r,i)=>r.forEach((v,j)=>text(v,[205,537,912][j],i?475+i*100:468,i?46:40,'middle',i?INK:GREY)));
[['1,200,000','too low'],['a window','is missing'],['a window that','never was']].forEach(([a,b],i)=>{
  const y=555+i*100;text(a,1130,y,38,'start',GREY);text(b,1130,y+42,38,'start',GREY);});
highlight(480,993,392,62);
text('FROM stream_revenue s',110,900,44,'start');
text('FULL JOIN batch_revenue b USING (window_start)',110,968,44,'start');
const q=text('WHERE s.revenue IS DISTINCT FROM b.revenue',110,1036,44,'start');
text('IS DISTINCT FROM: like <>, but it also works with NULL',W/2,1150,40,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;
person(300,gy,{s,mood:'unsure',look:1});person(1180,gy,{s,look:-1});
cLabel('tuan',265,1700,{side:'left'});cLabel('an',1220,1700);
cBubble('it never showed an error.',360,1290,{to:[305,head],size:46,maxW:420});
cBubble('no. it was just wrong.\nthat is why we compare.',1030,1290,{to:[1175,head],size:44,maxW:600});
signature();
