// size: 1500x2000
// out: comics/analytics-stack/images/1-09-modern-stack.png
// kit: tools/comic-kit.js
// Reader gets: the modern stack loads every source as it is into a warehouse, transforms it there, and the dashboard reads the clean tables.
cCaption('the modern stack: load every source as it is into a warehouse, then clean it there.',170,{size:60});
// sources
cyl(60,380,220,130);text('app db',170,475,44);
rect(60,560,220,100);text('CRM',170,622,44);
rect(60,710,220,100);text('ads',170,772,44);
rect(60,860,220,100);text('sheets',170,922,44);
text('sources',170,1010,42,'middle',GREY);
text('extract & load',500,360,42);
// warehouse
highlight(380,385,640,820);
cyl(410,400,580,780);
text('raw tables',700,600,40,'middle',GREY);
rect(440,630,245,80);text('raw_orders',562,682,38);rect(715,630,245,80);text('raw_users',837,682,38);
arrow([[700,730],[715,800],[700,862]],{stroke:BLUE,strokeWidth:3.4});text('transform',740,812,42,'start');
rect(440,880,245,80);text('orders',562,932,38);rect(715,880,245,80);text('customers',837,932,38);
text('clean tables',700,1010,40,'middle',GREY);
text('warehouse',700,1110,52);
arrow([[290,455],[350,520],[402,600]]);arrow([[290,610],[350,640],[402,680]]);
arrow([[290,760],[350,755],[402,760]]);arrow([[290,910],[350,880],[402,840]]);
// present
arrow([[1000,900],[1040,860],[1085,820]]);text('present',1030,965,42,'start');
frame(1095,620,365,300,'browser');
[[1135,70],[1200,130],[1265,95],[1330,160]].forEach(([x,h])=>rect(x,880-h,42,h,{fill:INK,fillStyle:'hachure',hachureGap:8,strokeWidth:2}));
line(1115,882,1440,882,{strokeWidth:2.2});
// an
const gy=1880,s=0.6,head=gy-790*s;
person(300,gy,{s,pose:'think',mood:'happy',look:1});
cBubble('keep the raw tables, and i can rebuild the clean ones any time.',900,1430,{to:[320,head],size:46,maxW:560,think:true});
cLabel('an',300-70*s,gy-380*s,{side:'left'});
signature();
