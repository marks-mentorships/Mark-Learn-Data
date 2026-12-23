// size: 1500x2000
// out: comics/dashboards/images/2-09-sort-and-lay-flat.png
// kit: tools/comic-kit.js
// Reader gets: lay bars flat and sort them by value, so the names fit and the ranking is visible.
cCaption('six cities in alphabetical order make the reader work. an sorts them.',140,{size:60,maxW:1200});
const V={'Hanoi':394020,'Da Nang':316520,'Ho Chi Minh City':262941,'Hoi An':120358,'Da Lat':85143,'Hue':21018};
text('before',60,310,44,'start',GREY);
['Da Lat','Da Nang','Hanoi','Ho Chi Minh City','Hoi An','Hue'].forEach((n,i)=>{const y=340+i*54;
  text(n,375,y+32,38,'end',GREY);rect(390,y,V[n]*260/394020,36,{stroke:GREY,fill:GREY,fillStyle:'hachure',hachureGap:10,strokeWidth:2,roughness:0.5});});
arrow([[700,480],[830,530],[860,660]],{stroke:BLUE,strokeWidth:5});
text('after',930,650,48,'start');
text('Paid revenue by city, March 2026',750,740,50);
['Hanoi','Da Nang','Ho Chi Minh City','Hoi An','Da Lat','Hue'].forEach((n,i)=>{const y=775+i*76,w=V[n]*760/394020;
  text(n,440,y+40,42,'end');rect(460,y,w,52,{fill:INK,fillStyle:'hachure',hachureGap:14,strokeWidth:3,roughness:0.5});
  text(V[n].toLocaleString('en-US'),460+w+18,y+40,40,'start');});
line(460,765,460,1235,{strokeWidth:2.6,roughness:0.5});
text('Paid revenue (USD)',840,1280,40);
frame(150,1310,1200,170,'editor');
highlight(697,1402,180,56);
text('y=alt.Y("city:N", title=None, sort="-x")',190,1443,44,'start');
const gy=1900,s=0.48,head=gy-790*s;
person(150,gy,{s,mood:'happy',look:1});
cBubble('hanoi first, hue last. no searching.',600,1622,{to:[175,head],size:44,maxW:560});
cLabel('an',185,1790);
lines(['ORDER BY in the query does not sort','the bars. the chart does its own sorting.'],840,1810,38,50,'middle',GREY);
signature();
