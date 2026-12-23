// size: 1500x2000
// out: comics/cicd/images/2-04-150-or-220.png
// kit: tools/comic-kit.js
// Reader gets: test a query on a tiny table whose answer you know, and include the row that must not count.
const tk=(x,y)=>{ell(x,y,56,56,{strokeWidth:2.4});curve([[x-14,y],[x-4,y+12],[x+15,y-13]],{strokeWidth:3});};
const xx=(x,y)=>{ell(x,y,56,56,{strokeWidth:2.4});line(x-12,y-12,x+12,y+12,{strokeWidth:3});line(x+12,y-12,x-12,y+12,{strokeWidth:3});};

cCaption('hoa counts paid bookings. bao counts pending ones too. a test writes the answer down.',120,{size:58,maxW:1420});
highlight(75,553,400,62);
rect(70,340,410,285);line(70,410,480,410);line(270,340,270,625);
text('amount',170,390,42);text('status',375,390,42);
[['100','paid'],['50','paid'],['70','pending']].forEach(([a,b],i)=>{text(a,170,464+i*66,42);text(b,375,464+i*66,42);});
arrow([[500,480],[640,480]]);
rect(660,380,700,210);lines(['select sum(amount) as revenue','from bookings',"where status = 'paid'"],700,440,40,58);
arrow([[1010,600],[1010,665]]);
text('150',760,760,90);tk(890,730);
text('220',1180,760,90,'middle',GREY);line(1080,750,1280,710,{strokeWidth:5});xx(1340,730);
text('made in memory by duckdb, gone after the test',750,860,40,'middle',GREY);
const gy=1800,s=0.6,head=gy-790*s;
person(220,gy,{s,mood:'happy',look:1});person(750,gy,{s,mood:'neutral'});person(1280,gy,{s,mood:'unsure',look:-1});
text('hoa',220,gy+80,48);text('an',750,gy+80,48);text('bao',1280,gy+80,48);
cBubble('150.',270,1140,{to:[230,head],size:52});
cBubble('220!',1230,1140,{to:[1270,head],size:52});
cBubble('without the 70, both queries say 150. keep it in.',750,1060,{to:[750,head],size:44,maxW:460});
signature();
