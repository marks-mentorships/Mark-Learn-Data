// size: 1500x2000
// out: comics/snowflake/images/3-10-dashboard-or-app.png
// kit: tools/comic-kit.js
// Reader gets: a dashboard reads data with the viewer's role, while a streamlit app reads with its owner's role, so choose with care.
cCaption('hoa wants to see the numbers. an can build a dashboard or an app. they check access differently.',140,{size:60});
frame(50,370,660,610,'browser','orders.dash');frame(750,370,700,610,'browser','ORDERS_APP (streamlit)');
text('99 orders',380,535,80);
const pts=[['Jan',29],['Feb',27],['Mar',35],['Apr',8]].map(([m,v],i)=>[140+i*160,880-v*7,m,v]);
pts.forEach(([x,y,m,v],i)=>{if(i)line(pts[i-1][0],pts[i-1][1],x,y);ell(x,y,18,18,{fill:INK,fillStyle:'solid'});
  text(String(v),x,y-28,38);text(m,x,945,38,'middle',GREY);});
text('99 orders',1100,515,60);
[['completed',67],['placed',13],['shipped',13],['returned',4],['return_pending',2]].forEach(([n,v],i)=>{const y=555+i*80,w=v*4.4;
  text(n,1060,y+36,38,'end');rect(1075,y,w,48,{fill:'#ddd',fillStyle:'solid',strokeWidth:2.4,roughness:0.8});text(String(v),1090+w,y+37,38,'start');});
highlight(895,996,410,56);
text('runs as the viewer',380,1036,44);text('runs as the owner',1100,1036,44);
text('both read DBT_PROD.ORDERS',W/2,1096,40,'middle',GREY);
const gy=1900,s=0.5,head=gy-790*s;

person(330,gy,{s,mood:'neutral',look:1});person(1150,gy,{s,mood:'happy',look:-1});
cLabel('hoa',280,1690,{side:'left'});cLabel('an',1200,1690);
cBubble('which one do i get?',350,1280,{to:[330,head],size:44,maxW:420});
cBubble('the dashboard. it shows only what your own role may read.',1040,1272,{to:[1145,head],size:44,maxW:620});
signature();
