// size: 1500x2000
// out: comics/dashboards/images/3-08-top-to-bottom.png
// kit: tools/comic-kit.js
// Reader gets: people read from the top, so put three to five key numbers first, then trend, breakdown and detail.
cCaption('hoa has ten seconds between two meetings. so the main numbers go on top.',130,{size:60,maxW:1250});
highlight(260,358,1192,150);
frame(250,270,1210,910,'browser','March 2026');
[['Paid revenue','$1,200,000',442],['Paid bookings','2,779',835],['Average booking value','$432',1240]].forEach(([l,v,x])=>{text(l,x,400,38);text(v,x,482,70);});
[520,700,1010].forEach(y=>line(268,y,1440,y,{stroke:GREY,strokeWidth:2}));
[['1 key','numbers',425],['2','trend',605],['3','breakdown',850],['4','detail',1090]].forEach(([a,b,y])=>lines([a,b],132,y,38,44,'middle',GREY));
const rev=[758840,696850,847760,856810,926660,973370,1005310,1106140,1093260,1167320,1193310,1232800,1333160,1020600,1200000];
const pts=rev.map((v,i)=>[280+i*80,685-v/1400000*150]);
pts.slice(1).forEach((p,i)=>line(...pts[i],...p,{strokeWidth:3,roughness:0.6}));
[['Hanoi',394020],['Da Nang',316520],['Ho Chi Minh City',262941],['Hoi An',120358],['Da Lat',85143],['Hue',21018]].forEach(([n,v],i)=>{const y=710+i*49;
  text(n,620,y+32,38,'end');rect(640,y+6,v/394020*700,30,{strokeWidth:2,roughness:0.8,fill:GREY,fillStyle:'hachure'});});
[1045,1090,1135].forEach(y=>[280,585,890,1195].forEach(x=>line(x,y,x+200,y,{stroke:GREY,strokeWidth:3})));
rect(250,1200,900,70,{strokeWidth:2.4});text('revenue, bookings, value = st.columns(3)',280,1247,38,'start');
text('KPI = key performance indicator. three to five, no more.',250,1316,38,'start',GREY);
const gy=1895,s=0.45,head=gy-790*s;
person(130,gy,{s,mood:'happy',look:1});
person(1370,gy,{s,pose:'point',to:[1250,1590],mood:'happy',look:-1});
cBubble('i got it before the coffee came.',470,1470,{to:[145,head],size:44,maxW:430});
cBubble('the details wait below.',1030,1470,{to:[1350,head],size:44,maxW:520});
cLabel('hoa',180,1820);cLabel('an',1320,1820,{side:'left'});
signature();
