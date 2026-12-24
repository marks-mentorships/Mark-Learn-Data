// size: 1500x2000
// out: comics/batch-vs-streaming/images/1-07-so-far.png
// kit: tools/comic-kit.js
// kit: comics/batch-vs-streaming/kit.js
// Reader gets: a fast number is provisional: it is the number so far. It may change when late events come, and the page must say so.
cCaption('so a fast number is a number "so far".\nthe page must say it.',150,{size:62,maxW:1400});
[[60,330,'4 january, 21:00','0'],[470,720,'4 january, 22:39','1'],[880,1110,'5 january, 6:00','1']].forEach(([x,y,t,n],i)=>{
  if(i===1)highlight(x+235,y+205,225,80);
  frame(x,y,560,330,'editor',t);text('check-ins, 20:00 to 21:00',x+280,y+130,42);
  text(n,x+150,y+275,130);
  if(i<2)text('so far',x+348,y+260,58);else lines(['counted by','the batch'],x+240,y+225,44,56);});
arrow([[630,500],[720,530],[735,705]],{strokeWidth:3.2});
arrow([[1040,890],[1130,920],[1145,1095]],{strokeWidth:3.2});
lines(['what if one event','comes late?'],765,580,44,58);
{const gy=1840,s=0.66;person(170,gy,{s,look:1,mood:'unsure'});cBubble('it said 0. now it\nsays 1. which\none is wrong?',555,1260,{to:[205,gy-790*s+12],size:44,maxW:500});cLabel('linh',170+50,gy-130);}
{const gy=1870,s=0.5;person(1290,gy,{s,look:-1,mood:'happy'});cBubble('neither. the first\none was early,\nand it said so.',800,1690,{to:[1245,gy-790*s+40],size:44,maxW:500});cLabel('an',1290+40,gy-90);}
signature();
