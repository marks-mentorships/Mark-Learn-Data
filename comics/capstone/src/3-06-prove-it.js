// size: 1500x2000
// out: comics/capstone/images/3-06-prove-it.png
// kit: tools/comic-kit.js
// Reader gets: the last test compares the paid money at the start of the road with the revenue at the end, so a lost or doubled booking shows up.
cCaption('linh wants proof. so an compares the end with the beginning.',130,{size:60,maxW:1100});
// scales
line(330,300,1170,300,{strokeWidth:6});line(750,300,750,530,{strokeWidth:5});ell(750,300,30,30,{fill:INK,fillStyle:'solid'});
[330,1170].forEach(x=>{line(x,300,x-150,420);line(x,300,x+150,420);curve([[x-170,420],[x,465],[x+170,420]],{strokeWidth:4});line(x-170,420,x+170,420);
  text('18,756.02',x,410,48);});
text('paid amounts in raw',330,525,40);text('revenue in the mart',1170,525,40);
// the road
[['raw.bookings',40,330],['staging',450,210],['star',740,170],['mart_daily_revenue',990,470]].forEach(([n,x,w],i)=>{
  rect(x,560,w,90);text(n,x+w/2,620,42);if(i<3)arrow([[x+w+8,605],[x+w+38,603],[x+w+74,605]]);});
const ty=frame(40,690,1420,340,'terminal');
highlight(228,ty+132,725,56);
lines(['$ uv run dbt build','...','18 of 18 PASS assert_revenue_matches_raw','Done. PASS=18 WARN=0 ERROR=0 SKIP=0'],80,ty+55,40,60);
text('first week loaded',750,1085,40,'middle',GREY);
text('it compares totals. money on the wrong day would still pass.',750,1140,40,'middle',GREY);
const gy=1880,s=0.5,head=gy-790*s;
person(270,gy,{s,mood:'happy',look:1});person(1100,gy,{s,mood:'happy',look:-1});
text('linh',270,gy+75,46);text('an',1100,gy+75,46);
cBubble('so nothing got lost on the way?',380,1290,{to:[272,head],size:44,maxW:400});
cBubble('not one dollar. and it\nchecks at every build.',1070,1310,{to:[1098,head],size:44,maxW:520});
signature();
