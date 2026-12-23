// size: 1500x2000
// out: comics/dashboards/images/2-07-the-question-picks-the-chart.png
// kit: tools/comic-kit.js
// Reader gets: say the question first, and the question picks the chart.
cCaption('everyone wants a chart. an asks for the question first.',150,{size:62,maxW:1200});
const cards=[['line','how did revenue change each month?'],['bar','which city earned the most?'],['stacked bar','how did channels split each month?'],['scatter','do pricier listings get fewer bookings?'],['histogram','are most bookings small?'],['single number','what is revenue this month?']];
const box=(x,y,w,h,f='hachure')=>rect(x,y,w,h,{fill:INK,fillStyle:f,hachureGap:10,strokeWidth:2.4,roughness:0.7});
highlight(215,572,120,60);
cards.forEach(([n,q],i)=>{const x=45+(i%3)*480,y=300+Math.floor(i/3)*500,b=y+230;
  rect(x,y,450,480,{strokeWidth:3});
  if(i!==5)line(x+60,b,x+390,b,{strokeWidth:2.4});
  if(i===0)[[70,70],[140,120],[210,100],[290,170],[380,190]].reduce((p,c)=>{if(p)line(x+p[0],b-p[1],x+c[0],b-c[1],{strokeWidth:4});return c;},null);
  if(i===1)[180,130,95,50].forEach((h,k)=>box(x+80+k*78,b-h,52,h));
  if(i===2)[[80,60],[100,70],[60,50],[110,70]].forEach(([a,c],k)=>{box(x+80+k*78,b-a,52,a,'solid');box(x+80+k*78,b-a-c,52,c);});
  if(i===3){line(x+60,b,x+60,y+40,{strokeWidth:2.4});[[90,170],[120,140],[160,155],[190,110],[240,120],[270,80],[320,90],[360,50]].forEach(([dx,dy])=>ell(x+dx,b-dy,16,16,{fill:INK,fillStyle:'solid',strokeWidth:1}));}
  if(i===4)[180,120,75,45,22].forEach((h,k)=>box(x+75+k*60,b-h,60,h));
  if(i===5)text('1.20M',x+225,y+180,110);
  text(n,x+225,y+310,48);lines(cWrap(q,390,38),x+225,y+375,38,50,'middle',GREY);});
const gy=1890,s=0.52,head=gy-790*s;
person(160,gy,{s,mood:'neutral',look:1});
person(1340,gy,{s,mood:'happy',look:-1});
cBubble('no pie?',430,1385,{to:[190,head],size:48,maxW:300});
cBubble('people compare lengths better than angles.',870,1640,{to:[1315,head],size:46,maxW:480});
text('tuan',160,1950,44);
cLabel('an',1320,1770,{side:'left'});
signature();
