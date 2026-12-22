// size: 1500x2000
// out: comics/git-github/images/1-10-blame.png
// kit: tools/comic-kit.js
// Reader gets: git blame shows which commit last changed each line, and git show opens that commit with its reason.
const pg=(x,y,w,h)=>rect(x,y,w,h,{fill:'#fff',fillStyle:'solid',strokeWidth:2.8});

cCaption('linh asks again: why is revenue less than all orders? an asks the line itself.',140,{size:60,maxW:1300});
const lift=(from,dy)=>[...svg.children].slice(from).forEach(e=>e.setAttribute('transform',`translate(0 ${dy})`));
const n0=svg.children.length;
text('$ git blame revenue.sql',80,370,42,'start');
highlight(92,618,1310,70);
rect(80,400,1340,300,{strokeWidth:3});
[475,545,615].forEach(y=>line(80,y,1420,y,{strokeWidth:y===475?2.6:1.6}));
[350,540].forEach(x=>line(x,400,x,700,{strokeWidth:2}));
[['commit','author','line'],['7748107','an','select sum(amount) as revenue'],['7748107','an','from orders'],['c4b3342','an','where status <> \'cancelled\'']].forEach((r,i)=>{
  const y=452+i*(i?72:0);const c=i?INK:GREY;text(r[0],215,y,40,'middle',c);text(r[1],445,y,40,'middle',c);text(r[2],570,y,40,'start',c);});
pg(200,830,1100,330);
arrow([[215,705],[190,790],[320,825]],{stroke:BLUE,strokeWidth:3.6});
text('git show c4b3342',750,895,42,'middle',GREY);line(230,925,1270,925,{strokeWidth:2});
text('Skip cancelled orders in revenue',250,990,46,'start');
text('The guest never pays for a cancelled order,',250,1065,42,'start');text('so it is not revenue.',250,1120,42,'start');
lift(n0,-65);
const gy=1890,s=0.56,head=gy-790*s;
person(230,gy,{s,pose:'think',mood:'unsure',look:1});person(1260,gy,{s,mood:'happy',look:-1});
cBubble('who took money out of my number?',460,1245,{to:[240,head],size:46,maxW:420});
cBubble('me. and here is why.',1030,1265,{to:[1260,head],size:46,maxW:360});
cLabel('linh',290,1720);cLabel('an',1200,1720,{side:'left'});
signature();
