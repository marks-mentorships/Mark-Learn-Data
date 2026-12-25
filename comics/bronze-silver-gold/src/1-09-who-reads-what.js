// size: 1500x2000
// out: comics/bronze-silver-gold/images/1-09-who-reads-what.png
// kit: tools/comic-kit.js
// Reader gets: dashboards read gold, analysts also work in silver, and engineers look after bronze. Nobody puts a chart on bronze.
// rack(x,y,w,hs): two posts and one board per height in hs, from top to bottom. Returns the top y of every board.
const rack=(x,y,w,hs)=>{const h=hs.reduce((a,b)=>a+b,0);
  [x,x+w-24].forEach(px=>rect(px,y-40,24,h+100,{strokeWidth:3}));let by=y;
  return hs.map(v=>{by+=v;rect(x-22,by,w+44,24,{fill:'#fff',fillStyle:'solid',strokeWidth:3.4});return by;});};
cCaption('everyone has a shelf.\nand nobody puts a chart on bronze.',130,{size:62,maxW:1250});
const [g,s,b]=rack(250,330,1190,[450,450,470]);
text('gold',130,g-200,58);text('silver',130,s-200,58);text('bronze',130,b-200,54);
const k=0.48,h=790*k;
// gold: a dashboard with real numbers
let y=frame(310,g-385,630,375,'browser','after ads, million VND');
highlight(504,y+218,180,44);
[['Hoi An','38.5',385],['Hanoi','31.7',317],['Da Nang','23.95',240]].forEach(([n,v,l],i)=>{const yy=y+30+i*92;text(n,328,yy+38,40,'start');rect(500,yy,l*0.78,52,{strokeWidth:2.8});text(v,512,yy+38,38,'start');});
person(1000,g,{s:k,look:-1,mood:'happy'});cLabel('linh',1035,g-70);
person(1310,g,{s:k,look:-1,mood:'happy'});cLabel('hoa',1275,g-160,{side:'left'});
// silver: a query
y=frame(310,s-345,680,335,'editor','one more question');
lines(['SELECT ad_id, cost_vnd','FROM int_ads','WHERE city_id = 2;'],345,y+75,46,72);
person(1200,s,{s:k,look:-1,mood:'happy'});cLabel('an',1235,s-90);
// bronze: no chart here
person(340,b,{s:k,look:1});cLabel('tuan',375,b-60);
cBubble('no. ad 7 would\ncount twice.',700,b-290,{to:[382,b-h+40],size:44,maxW:350});
rect(1010,b-320,370,250,{strokeWidth:3});rect(1060,b-160,80,90,{strokeWidth:2.8});rect(1155,b-210,80,140,{strokeWidth:2.8});rect(1250,b-280,80,210,{strokeWidth:2.8});
line(990,b-335,1400,b-55,{strokeWidth:6});line(1400,b-335,990,b-55,{strokeWidth:6});
signature();
