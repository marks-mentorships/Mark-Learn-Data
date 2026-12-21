// size: 2000x1125
// out: decks/analytics-stack/images/11-modern-stack.png
// Reader gets: sources are loaded raw into a warehouse, transformed into clean tables there, and then shown in a dashboard.
text('the modern analytics stack',1000,115,80);
highlight(610,200,780,780);
// sources
const src=[['app db',270,130,true],['CRM',430,110],['ads',590,110],['sheets',750,110]];
src.forEach(([n,y,h,c])=>{if(c){cyl(60,y,240,h);text(n,180,y+88,40);}else{rect(60,y,240,h);text(n,180,y+h*0.65,42);}});
text('sources',180,935,42,'middle',GREY);
const tg=[480,550,625,700];
src.forEach(([n,y,h],i)=>{const yc=y+h/2;arrow([[315,yc],[460,(yc+tg[i])/2+10],[640,tg[i]]],{strokeWidth:2.6});});
text('extract & load',430,215,42);
// warehouse
cyl(650,230,660,720);
text('raw tables',980,440,40,'middle',GREY);
rect(700,465,270,80);text('raw_orders',835,520,38);rect(990,465,270,80);text('raw_users',1125,520,38);
arrow([[980,570],[1000,630],[980,690]],{stroke:BLUE,strokeWidth:3.2});text('transform',1040,650,42,'start');
rect(700,715,270,80);text('orders',835,770,40);rect(990,715,270,80);text('customers',1125,770,40);
text('clean tables',980,850,40,'middle',GREY);
text('warehouse',980,925,48);
// present
const ty=frame(1530,420,400,330,'browser');
line(1570,715,1890,715,{strokeWidth:2.4});[70,130,100,170].forEach((h,i)=>rect(1595+i*75,715-h,50,h,{fill:'#999',fillStyle:'hachure',hachureGap:8,strokeWidth:2.6}));
arrow([[1325,735],[1420,700],[1515,640]],{strokeWidth:2.8});
text('present',1480,800,42);
signature();
