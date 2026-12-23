// size: 1500x2000
// out: comics/data-modeling/images/4-10-four-questions-first.png
// kit: tools/comic-kit.js
// Reader gets: design a table in four steps, in this order: process, grain, dimensions, measures; then write the SQL.
cCaption('linh asks what came in each month, and from whom. an writes no SQL yet.',130,{size:60,maxW:1150});
highlight(432,405,246,70);
[['1 process',['a guest pays']],['2 grain',['one row per','payment,','563 rows']],['3 dimensions',['date paid,','guest, listing','version, kind']],['4 measures',['amount_vnd','(refunds are','negative)']]].forEach(([h,a],i)=>{
  const x=40+i*370;rect(x,380,310,120);text(h,x+155,455,44);lines(a,x+155,575,38,52,'middle');
  if(i)arrow([[x-56,440],[x-30,437],[x-6,440]],{strokeWidth:3});});
rect(300,750,900,400);text('checks before anyone sees it',750,830,46);line(340,860,1160,860,{strokeWidth:2.4});
['the grain is unique','every key finds its row','rows and total match the app'].forEach((t,i)=>{const y=940+i*80;
  line(360,y-14,378,y+4,{strokeWidth:4});line(378,y+4,412,y-40,{strokeWidth:4});text(t,450,y,44,'start');});
const gy=1880,s=0.52,head=gy-790*s;
person(250,gy,{s,mood:'happy',look:1});
person(1180,gy,{s,pose:'point',mood:'happy',look:1,to:[1420,1160]});
cBubble('you are not typing.',420,1290,{to:[265,head],size:48,maxW:360});
cBubble('four answers first. then the SQL is easy.',760,1540,{to:[1125,head+20],size:44,maxW:420});
cLabel('linh',250-75*s,gy-200*s,{side:'left'});cLabel('an',1180+75*s,gy-200*s);
signature();
