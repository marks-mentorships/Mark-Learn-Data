// size: 1500x2000
// out: comics/analytics-stack/images/2-07-elt-and-the-lake.png
// kit: tools/comic-kit.js
// Reader gets: ETL cleans data on a server before the warehouse; ELT loads it raw (maybe via a cheap data lake) and transforms it inside the warehouse, and ELT won.
cCaption('clean the data before it lands, or after? an picks ELT.',150,{size:62});
const L=380, R=1110;
line(745,310,745,1110,{strokeWidth:2,stroke:GREY});
text('ETL',L,360,64); text('transform, then load',L,410,38,'middle',GREY);
text('ELT',R,360,64); text('load, then transform',R,410,38,'middle',GREY);
const srcs=x=>['app db','ads','csv files'].forEach((n,i)=>{rect(x+i*210,445,190,58);text(n,x+i*210+95,486,38);});
// ETL: sources -> staging server (T) -> warehouse, clean only
srcs(75);
arrow([[L,520],[L+6,560],[L,598]],{strokeWidth:2.8});
rect(150,610,460,160); text('staging server',L,675,44); text('T: transform',L,740,46);
arrow([[L,785],[L+6,825],[L,862]],{strokeWidth:2.8});
cyl(230,875,300,215); text('warehouse',L,995,44); text('clean only',L,1045,38,'middle',GREY);
// ELT: sources -> data lake (optional) -> warehouse, raw -> T -> clean inside
srcs(805);
arrow([[R,520],[R+6,555],[R,592]],{strokeWidth:2.8});
ell(R,612,600,46,{strokeWidth:3});
line(R-300,612,R-262,850,{strokeWidth:3.2}); line(R+300,612,R+262,850,{strokeWidth:3.2});
curve([[R-262,850],[R,872],[R+262,850]],{strokeWidth:3.2});
['orders_2020-01-04.csv','events.json','ads_export.csv'].forEach((f,i)=>{rect(R-225,648+i*66,450,54,{strokeWidth:2.4});text(f,R,688+i*66,38);});
text('data lake: optional, any format',R,920,38,'middle',GREY);
arrow([[R,938],[R+6,968],[R,995]],{strokeWidth:2.8});
const wx=780,wy=1000,ww=660,wh=270,e=50;
ell(wx+ww/2,wy+e/2,ww,e); line(wx,wy+e/2,wx,wy+wh-e/2); line(wx+ww,wy+e/2,wx+ww,wy+wh-e/2);
curve([[wx,wy+wh-e/2],[wx+ww*0.25,wy+wh-e*0.08],[wx+ww*0.5,wy+wh],[wx+ww*0.75,wy+wh-e*0.08],[wx+ww,wy+wh-e/2]]);
highlight(1060,1090,100,110);                        // the T happens inside the warehouse
rect(805,1080,180,130); text('raw',895,1135,40); text('tables',895,1180,40);
arrow([[990,1145],[1025,1138],[1055,1145]],{strokeWidth:2.6});
text('T',1110,1175,80);
arrow([[1165,1145],[1200,1138],[1230,1145]],{strokeWidth:2.6});
rect(1240,1080,180,130); text('clean',1330,1135,40); text('tables',1330,1180,40);
text('warehouse',R,1310,40,'middle',GREY);
text('the lake is the old',L,1160,38,'middle',GREY); text('staging area, renamed',L,1205,38,'middle',GREY);
const gy=1880,s=0.55,head=gy-790*s;
person(260,gy,{s,pose:'rest',mood:'happy',look:1});
person(1240,gy,{s,pose:'rest',mood:'happy',look:-1});
cLabel('tuan',215,gy-210,{side:'left'}); cLabel('an',1280,gy-210);
cBubble('warehouses got cheap. i load raw now and write the T in SQL myself.',730,1530,{to:[1192,1528],size:44,maxW:600});
signature();
