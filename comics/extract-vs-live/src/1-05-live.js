// size: 1500x2000
// out: comics/extract-vs-live/images/1-05-live.png
// kit: tools/comic-kit.js
// Reader gets: in live mode every chart sends its own SQL at every click, so the number is as new as the warehouse. Tableau calls it a live connection, Power BI calls it DirectQuery.
// clock face at x,y with radius r that shows h:m
const clockAt=(x,y,r,h,m=0)=>{ell(x,y,2*r,2*r,{strokeWidth:3.6,fill:'#fff',fillStyle:'solid'});
  const hand=(t,l,w)=>line(x,y,x+Math.sin(t)*l,y-Math.cos(t)*l,{strokeWidth:w,roughness:0.7});
  hand((h%12+m/60)/12*2*Math.PI,r*0.5,5);hand(m/60*2*Math.PI,r*0.78,3.6);};
// a wide warehouse: like cyl(), with a flatter lid of height e. rough.js draws a wide oval about 8% too narrow, hence 1.085
const wideCyl=(x,y,w,h,e)=>{const o={strokeWidth:3.6};ell(x+w/2,y+e/2,w*1.085,e,o);line(x,y+e/2,x,y+h-e/2,o);line(x+w,y+e/2,x+w,y+h-e/2,o);
  curve([[x,y+h-e/2],[x+w*0.25,y+h-e*0.08],[x+w/2,y+h],[x+w*0.75,y+h-e*0.08],[x+w,y+h-e/2]],o);};
cCaption('tuan\u2019s charts keep no copy.\neach one sends its own SQL.',140,{size:64});
clockAt(1095,1352,50,9);wideCyl(60,1160,1380,300,110);text('the warehouse, 9:00',W/2,1372,56);
highlight(157,478,236,116);
[['all bookings','243',[]],['in Hanoi','68',["WHERE city_name","  = 'Hanoi'"]],['in april','21',["WHERE created_at","  >= '2020-04-01'"]]].forEach(([name,n,where],i)=>{
  const x=60+i*475,c=x+215;
  rect(x,320,430,310,{strokeWidth:3.2});text(name,c,390,48);text(n,c,572,112);
  // the question goes down, the answer comes up
  frame(x,720,430,310,'editor');lines(['SELECT count(*)','FROM bookings',...where],x+28,838,40,54);
  line(x+90,645,x+90,708,{strokeWidth:4.5});arrow([[x+90,1045],[x+88,1130],[x+90,1215]],{strokeWidth:4.5});
  line(x+350,1215,x+350,1045,{strokeWidth:4.5});arrow([[x+350,708],[x+351,680],[x+350,645]],{strokeWidth:4.5});
  text('SQL',x+110,1115,40,'start');text(n,x+330,1115,48,'end');});
lines(['a query: a question,','written in SQL'],60,1590,40,54,'start',GREY);
const gy=1870,s=0.45,head=gy-790*s;
person(1325,gy,{s,mood:'happy',look:-1});cLabel('tuan',1280,gy-65,{side:'left'});
cBubble('my number is as new as the warehouse. it cannot be newer.',875,1645,{to:[1288,head+40],size:46,maxW:480});
lines(['Tableau: live connection','Power BI: DirectQuery'],60,1735,40,54,'start',GREY);
signature();
