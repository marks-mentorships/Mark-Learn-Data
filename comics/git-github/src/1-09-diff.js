// size: 1500x2000
// out: comics/git-github/images/1-09-diff.png
// kit: tools/comic-kit.js
// Reader gets: git diff shows the exact lines that changed, so you can stage the real fix and leave out a leftover test line.
const pg=(x,y,w,h)=>rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});

cCaption('two files changed. one edit is a fix, the other is a leftover from testing.',130,{size:60,maxW:1200});
pg(60,310,660,720);pg(780,310,660,720);
text('git diff bookings_by_city.sql',390,380,38);text('git diff daily_bookings.sql',1110,380,38);
line(80,410,700,410,{strokeWidth:2});line(800,410,1420,410,{strokeWidth:2});
highlight(92,605,470,54);
text('join listings l',110,500,38,'start',GREY);text('on l.id = b.listing_id',170,560,38,'start',GREY);
text('+where l.city <> \'test\'',110,645,38,'start');text('group by 1',110,715,38,'start',GREY);
text('from bookings',830,520,38,'start',GREY);text('group by 1',830,590,38,'start',GREY);text('+limit 10',830,660,38,'start');
text('stage this',390,860,52);text('git add bookings_by_city.sql',390,940,38);
text('leave this out',1110,860,52);
text('staged',1000,1100,38,'middle',GREY);text('not staged',1180,1100,38,'middle',GREY);
[['bookings_by_city.sql','M',''],['daily_bookings.sql','','M']].forEach(([n,a,b],i)=>{const y=1125+i*95;
  rect(960,y,80,70,{strokeWidth:2});rect(1140,y,80,70,{strokeWidth:2});text(a,1000,y+50,42);text(b,1180,y+50,42);text(n,420,y+50,42,'start');});
text('git diff --staged shows what the next commit will hold',W/2,1400,40);
const gy=1900,s=0.5,head=gy-790*s;
person(480,gy,{s,pose:'think',mood:'unsure',look:1});
cBubble('a plus is a new line. the limit 10 is my test.',1000,1590,{to:[520,head],size:46,maxW:460});
cLabel('an',420,1760,{side:'left'});
signature();
