// size: 1500x2000
// out: comics/extract-vs-live/images/1-01-two-numbers-at-nine.png
// kit: tools/comic-kit.js
// Reader gets: at 9:00 linh's dashboard says 241 bookings and tuan's screen says 243. Nobody is wrong: the two numbers have different ages (data freshness).
// clock face at x,y with radius r that shows h:m
const clockAt=(x,y,r,h,m=0)=>{ell(x,y,2*r,2*r,{strokeWidth:3.6,fill:'#fff',fillStyle:'solid'});
  const hand=(t,l,w)=>line(x,y,x+Math.sin(t)*l,y-Math.cos(t)*l,{strokeWidth:w,roughness:0.7});
  hand((h%12+m/60)/12*2*Math.PI,r*0.5,6);hand(m/60*2*Math.PI,r*0.78,4.5);};
cCaption('it is 9:00. linh and tuan count the same bookings.',140,{size:64,maxW:1000});
clockAt(W/2,460,150,9);text('9 april 2020',W/2,680,48);
highlight(170,555,265,140);
[[60,241],[930,243]].forEach(([x,n])=>{frame(x,400,510,400,'browser');text(String(n),x+240,672,150);text('bookings so far',x+255,752,44);});
text('dashboard = a page of charts',W/2,875,42,'middle',GREY);
const gy=1785,s=0.55,head=gy-790*s;
person(230,gy,{s,mood:'unsure',look:1});person(750,gy,{s,mood:'happy'});person(1270,gy,{s,mood:'neutral',look:-1});
cBubble('is my dashboard wrong?',275,1095,{to:[232,head-8],size:48,maxW:330});
cBubble('no. ask how old each number is.',750,1095,{to:[750,head-8],size:48,maxW:330});
cBubble('mine is from 9:00.',1235,1095,{to:[1268,head-8],size:48,maxW:260});
text('linh, founder',230,1855,46);text('an, analyst',750,1855,46);text('tuan, engineer',1250,1855,46);
signature();
