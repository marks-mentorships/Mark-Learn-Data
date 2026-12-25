// size: 1500x2000
// out: comics/extract-vs-live/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: the same chart shows two numbers, because one reads a copy from 6:00 and the other asks the warehouse now.
// clock face at x,y with radius r that shows h:m
const clockAt=(x,y,r,h,m=0)=>{ell(x,y,2*r,2*r,{strokeWidth:3.6,fill:'#fff',fillStyle:'solid'});
  const hand=(t,l,w)=>line(x,y,x+Math.sin(t)*l,y-Math.cos(t)*l,{strokeWidth:w,roughness:0.7});
  hand((h%12+m/60)/12*2*Math.PI,r*0.5,5);hand(m/60*2*Math.PI,r*0.78,3.6);};
// a wide warehouse: like cyl(), with a flatter lid of height e. rough.js draws a wide oval about 8% too narrow, hence 1.085
const wideCyl=(x,y,w,h,e)=>{const o={strokeWidth:3.6};ell(x+w/2,y+e/2,w*1.085,e,o);line(x,y+e/2,x,y+h-e/2,o);line(x+w,y+e/2,x+w,y+h-e/2,o);
  curve([[x,y+h-e/2],[x+w*0.25,y+h-e*0.08],[x+w/2,y+h],[x+w*0.75,y+h-e*0.08],[x+w,y+h-e/2]],o);};
// bookings per month, November to April, on a base line
const months=(x,y,last)=>{[12,30,44,57,79,last].forEach((n,i)=>rect(x+i*68,y-n*2.6,44,n*2.6,{strokeWidth:3}));line(x-20,y,x+410,y,{strokeWidth:3});};
text('BI extract vs live query',W/2,210,112);
highlight(375,275,750,84);text('how old is your number?',W/2,338,60);
[[110,241,19],[830,243,21]].forEach(([x,n,a])=>{frame(x,440,560,500,'browser');text(String(n),x+145,640,116);months(x+85,895,a);});
// the extract: the wire stops at the copy
arrow([[390,945],[388,1010],[390,1080]],{strokeWidth:5});
rect(150,1090,480,230,{strokeWidth:3.6});clockAt(285,1205,82,6);text('6:00',400,1190,64,'start');text('a copy',400,1260,50,'start');
// live: the wire goes on to the warehouse
arrow([[1110,945],[1118,1200],[1104,1350],[1110,1545]],{strokeWidth:5});
clockAt(1110,1205,82,9);text('9:00',1225,1225,64,'start');
text('extract',390,1400,64);text('live',1010,1400,64,'end');
wideCyl(110,1460,1280,390,150);text('the warehouse',W/2,1735,64);
signature();
