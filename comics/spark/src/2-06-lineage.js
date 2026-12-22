// size: 1500x2000
// out: comics/spark/images/2-06-lineage.png
// kit: tools/comic-kit.js
// Reader gets: spark remembers how each partition was made, so if one is lost it rebuilds only that one from the source.
const pBox=(x,y,w,h,title,rows,size=42)=>{rect(x,y,w,h,{strokeWidth:3});if(title)text(title,x+w/2,y+48,38,'middle',GREY);
  const y0=title?y+108:y+(h-(rows.length-1)*size*1.35)/2+size*0.32;rows.forEach((r,i)=>text(r,x+w/2,y0+i*size*1.35,size));};

cCaption('a machine dies and takes partition 2 with it. nobody made a copy.',150,{size:62});
text('source',250,370,42,'middle',GREY); text('filter',615,370,42,'middle',GREY); text('result',940,370,42,'middle',GREY);
highlight(1160,625,270,90);
[[400,'Hanoi 40, 20','Hanoi, 40'],[610,'Da Nang 30, 50','Da Nang, 50'],[880,'Hanoi 60, Hoi An 10','Hanoi, 60']].forEach(([y,src,res],i)=>{
  pBox(50,y,400,120,'',[src],38);pBox(530,y,170,120,'',['>= 40'],38);
  arrow([[460,y+60],[490,y+60],[520,y+60]]);arrow([[710,y+60],[750,y+60],[792,y+60]]);
  if(i!=1)pBox(805,y,270,120,'',[res],44);});
rect(805,610,270,120,{stroke:GREY}); text('Da Nang, 50',940,685,44,'middle',GREY);
line(795,600,1085,740,{strokeWidth:5}); line(1085,600,795,740,{strokeWidth:5});
pBox(1150,610,290,120,'',['Da Nang, 50'],44);
arrow([[410,740],[500,790],[600,745]],{strokeWidth:3});
arrow([[650,740],[800,825],[1080,825],[1270,745]],{stroke:BLUE,strokeWidth:3.6});
text('lineage: the recipe for every piece',W/2,1068,52);
const gy=1900,s=0.5,head=gy-790*s;
person(290,gy,{s,mood:'unsure',look:1});
person(1210,gy,{s,pose:'wave',mood:'happy',look:-1});
cBubble('so we lost data?',410,1285,{to:[295,head],size:48,maxW:460});
cBubble('no. spark follows the recipe again, for that piece only.',1045,1285,{to:[1200,head],size:46,maxW:520});
cLabel('tuan',340,gy-220); cLabel('an',1160,gy-220,{side:'left'});
signature();
