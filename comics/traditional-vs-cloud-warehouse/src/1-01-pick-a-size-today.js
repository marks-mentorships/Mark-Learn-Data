// size: 1500x2000
// out: comics/traditional-vs-cloud-warehouse/images/1-01-pick-a-size-today.png
// kit: tools/comic-kit.js
// Reader gets: a traditional warehouse is bought before the first row is loaded, so its size is a guess about the next years.
cCaption('linh wants a data warehouse.\nthe traditional way: buy a box of machines.',150,{size:64,maxW:1450});
lines(['a data warehouse:','one database for','all our reports'],60,430,46,60,'start',GREY);
rect(600,330,850,800,{strokeWidth:3.4});
text('order form',1025,430,64);line(650,465,1400,465,{strokeWidth:2.6});
text('one warehouse, to keep for years',1025,550,45);
[['rows loaded so far','0',670],['rows in three years','?',780]].forEach(([l,v,y])=>{text(l,650,y,46,'start');text(v,1285,y,60);
  line(1175,y+18,1395,y+18,{strokeWidth:2});});
highlight(1180,846,212,90);
text('machines',650,910,46,'start');rect(1175,842,222,100,{strokeWidth:3.4});
text('signed',650,1060,46,'start');line(830,1065,1395,1065,{strokeWidth:2});
const gy=1880,s=0.8,s2=0.6,head=gy-790*s,head2=gy-790*s2;
person(230,gy,{s,pose:'think',mood:'unsure',look:1});
person(1270,gy,{s:s2,look:-1});
cBubble('how big will\nwe be in three\nyears?',310,900,{to:[245,head-6],size:48,maxW:400});
cBubble('nobody knows.\nbut the form wants\na number today.',800,1400,{to:[1205,head2+90],size:48,maxW:500});
cLabel('linh, founder',230+75*s,gy-120*s);cLabel('tuan, engineer',1270-75*s2,gy-200*s2,{side:'left'});
signature();
