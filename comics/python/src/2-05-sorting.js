// size: 1500x2000
// out: comics/python/images/2-05-sorting.png
// kit: tools/comic-kit.js
// Reader gets: sorted needs a key that says what to sort by, and a second value in the key decides ties.
const code=(src,x,y,size,lh)=>src.split('\n').forEach(l=>{if(!l){y+=lh/2;return;}const t=l.trimStart();
  text(t,x+(l.length-t.length)*size*0.5,y,size,'start');y+=lh;});

cCaption('hoa wants the three most expensive listings. two of them tie for third place.',130,{size:60,maxW:1400});
frame(60,270,1380,470,'editor');
code(`ranked = sorted(
    listings,
    key=lambda row: (-row["price_vnd"], row["name"]),
)
for row in ranked[:3]:
    print(row["name"], row["price_vnd"])`,100,400,40,54);
text('-row["price_vnd"]  highest first',1410,400,38,'end',GREY);
text('row["name"]  same price? A to Z',1410,452,38,'end',GREY);
text('lambda: a small function without a name',750,790,38,'middle',GREY);
highlight(190,1002,950,62);
text('name',230,865,40,'start',GREY);text('price_vnd',1100,865,40,'end',GREY);line(200,885,1130,885,{strokeWidth:2.4});
[['Sunrise House 8','1820000',945],['Bamboo House 10','1770000',995],['Bamboo House 2','1650000',1045],['River House 12','1650000',1135]].forEach(([n,p,y],i)=>{
  const c=i<3?INK:GREY;text(n,230,y,42,'start',c);text(p,1100,y,42,'end',c);});
line(200,1075,1130,1075,{strokeWidth:2.4,stroke:GREY});
curve([[1150,1025],[1185,1030],[1185,1120],[1150,1125]],{stroke:BLUE,strokeWidth:3.6,roughness:0.8});
text('not in the first three',720,1135,38,'middle',GREY);
const gy=1900,s=0.43,head=gy-790*s;
person(260,gy,{s,mood:'happy',look:1});person(1240,gy,{s,mood:'happy',look:-1});
cBubble('why bamboo and not river?',370,1310,{to:[265,head-4],size:46,maxW:440});
cBubble('same price, so the name decides. every time.',1120,1310,{to:[1235,head-4],size:46,maxW:440});
cLabel('hoa',300,1810);cLabel('an',1200,1810,{side:'left'});
signature();
