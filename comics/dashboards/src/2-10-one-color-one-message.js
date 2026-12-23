// size: 1500x2000
// out: comics/dashboards/images/2-10-one-color-one-message.png
// kit: tools/comic-kit.js
// Reader gets: give the one line that matters a strong color and draw the rest in light gray.
cCaption('four channels, one story. so an gives a color to only one of them.',140,{size:60,maxW:1200});
text('Paid revenue: social and the other channels',750,320,46);
const base=1080,k=650/600,px=i=>200+i*200,py=v=>base-v*k;
text('thousand USD',60,385,38,'start',GREY);
line(170,base,1230,base,{strokeWidth:2.6,roughness:0.5});line(170,base,170,py(600),{strokeWidth:2.6,roughness:0.5});
[0,100,200,300,400,500,600].forEach(v=>{line(160,py(v),170,py(v),{strokeWidth:2});text(String(v),150,py(v)+13,38,'end',GREY);});
['Oct','Nov','Dec','Jan','Feb','Mar'].forEach((m,i)=>text(m,px(i),base+50,40));
text('october 2025 to march 2026',700,base+100,38,'middle',GREY);
const ln=(a,o)=>a.slice(1).forEach((v,i)=>line(px(i),py(a[i]),px(i+1),py(v),o));
[['direct',[274,276,293,313,276,275]],['search',[481,487,504,548,497,501]],['partner',[102,116,112,121,109,112]]].forEach(([n,a])=>{
  ln(a,{stroke:'#bbb',strokeWidth:3,roughness:0.4});text(n,1225,py(a[5])+(n==='direct'?30:12),40,'start',GREY);});
const so=[310,315,324,351,138,313];ln(so,{stroke:VIOLET,strokeWidth:9,roughness:0.4});
text('social',1225,py(313)-12,44,'start',VIOLET);
ell(px(4),py(138),22,22,{fill:VIOLET,stroke:VIOLET,fillStyle:'solid',strokeWidth:1});
text('138',px(4),py(138)-55,44);
frame(130,1210,1240,245,'editor');
lines(['color=alt.when(alt.datum.channel == "social")','  .then(alt.value("#6d28d9"))','  .otherwise(alt.value("lightgray"))'],170,1325,40,48);
lines(['strong against gray also works for readers','who cannot tell red from green'],750,1500,38,48,'middle',GREY);
const gy=1900,s=0.45,head=gy-790*s;
person(140,gy,{s,mood:'happy',look:1});
person(1360,gy,{s,mood:'happy',look:-1});
cBubble('even from here i see it.',450,1715,{to:[160,head],size:44,maxW:330});
cBubble('one message per chart.',950,1780,{to:[1340,head],size:44,maxW:330});
text('hoa',140,1955,44);
cLabel('an',1335,1790,{side:'left'});
signature();
