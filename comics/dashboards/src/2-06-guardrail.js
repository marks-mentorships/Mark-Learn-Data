// size: 1500x2000
// out: comics/dashboards/images/2-06-guardrail.png
// kit: tools/comic-kit.js
// Reader gets: a guardrail is a metric that must not get worse while you push another one.
cCaption('bao wants to push bookings up. an adds one number that must stay under a line.',150,{size:60,maxW:1250});
arrow([[220,900],[222,650],[220,400]],{stroke:BLUE,strokeWidth:12,roughness:1});
lines(['paid bookings:','push this up'],220,970,44,56,'middle');
// cancellation rate: 200px per point around the 8% rail; points, not bars
const base=1000,py=r=>560-(r-8)*200,P=[[650,'january','7.8%',7.8],[950,'february','8.7%',8.7],[1250,'march','7.2%',7.2]];
text('cancellation rate',950,310,44);
highlight(890,py(8.7)-70,120,100);
line(520,py(8),1420,py(8),{strokeWidth:9,roughness:0.7});
text('limit 8%',520,py(8)-24,42,'start');
line(520,base,1420,base,{strokeWidth:2,stroke:GREY,roughness:0.6});
P.forEach(([x,m,l,r])=>{ell(x,py(r),24,24,{fill:INK,fillStyle:'solid',strokeWidth:1});text(l,x,r>8?py(r)-24:py(r)+60,44);text(m,x,base+55,42);});
rect(150,1100,1200,210,{strokeWidth:2.8});
text('march: 248 cancelled / 3,437 bookings = 7.2%',190,1180,42,'start');
text('248 / 2,779 paid = 8.9%, a false alarm',190,1270,42,'start');
line(1262,1166,1278,1182,{strokeWidth:5});line(1278,1182,1310,1140,{strokeWidth:5});
line(1265,1235,1305,1275,{strokeWidth:5});line(1305,1235,1265,1275,{strokeWidth:5});
text('write down what you divide by',750,1370,40,'middle',GREY);
const gy=1890,s=0.55,head=gy-790*s;
person(160,gy,{s,mood:'happy',look:1});
person(1340,gy,{s,mood:'neutral',look:-1});
cBubble('a big discount, and bookings go up!',555,1510,{to:[190,head],size:46,maxW:460});
cBubble('and if they all cancel? we watch that too.',890,1780,{to:[1315,head],size:46,maxW:440});
text('bao',160,1950,44);
cLabel('an',1320,1770,{side:'left'});
signature();
