// size: 1500x2000
// out: comics/ai-agents/images/1-09-blast-radius.png
// kit: tools/comic-kit.js
// Reader gets: the agent can run any command you can, so limit what it can reach before you start.
cCaption('the agent can run any command you can. so make the reachable world small.',140,{size:62,maxW:1250});
ell(580,740,1060,840,{strokeWidth:4});
rect(410,450,300,150);text('the agent',560,540,50);
highlight(605,712,350,60);
[[165,690,'dev target'],[585,690,'read-only role'],[165,805,'XSMALL warehouse'],[585,805,'limit on queries']].forEach(([x,y,s])=>{rect(x,y,390,100,{strokeWidth:2.6});text(s,x+195,y+63,38);});
cyl(1220,500,220,300);text('prod',1330,680,52);
arrow([[715,530],[880,550],[1030,610]]);
line(1085,600,1140,660,{strokeWidth:7});line(1140,600,1085,660,{strokeWidth:7});
const gy=1860,s=0.48,head=gy-790*s;
person(250,gy,{s,pose:'point',to:[380,1500],mood:'neutral',look:1});
person(1200,gy,{s,pose:'rest',mood:'happy',look:-1});
cBubble('and prod?',300,1290,{to:[250,head],size:46,maxW:300});
cBubble('no write grant. it can\u2019t, even if it wants to.',1040,1280,{to:[1195,head],size:44,maxW:600});
cLabel('tuan',200,gy-170,{side:'left'});cLabel('an',1250,gy-170);
text('keys stay in env vars, never in the chat.',700,1950,40,'middle',GREY);
signature();
