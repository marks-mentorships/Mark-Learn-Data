// size: 1500x2000
// out: comics/dbt/images/0-01-cover.png
// kit: tools/comic-kit.js
// Reader gets: this is a comic about dbt: a pile of loose SQL scripts on top, one ordered project at the bottom.
// top: five loose sheets
[[60,150,'users.sql'],[550,190,'bookings_v2.sql'],[1040,140,'payments_new.sql'],[270,410,'revenue_final.sql'],[810,430,'revenue_final2.sql']].forEach(([x,y,n])=>{
  rect(x,y,390,240,{fill:'#fff',fillStyle:'solid',strokeWidth:3});text(n,x+195,y+60,40);
  [110,150,190].forEach((d,i)=>line(x+40,y+d,x+340-i*40,y+d,{strokeWidth:2,stroke:GREY}));});
[[160,590],[490,150],[735,590],[990,170],[1320,590]].forEach(([x,y])=>text('?',x,y,100,'middle',GREY));
highlight(588,830,324,120);
text('dbt,',750,920,112);text('drawn',750,1050,112);
text('a comic in four chapters',750,1160,56,'middle',GREY);
// bottom: tidy graph
rect(40,1400,330,100);text('raw_bookings',205,1465,40);
arrow([[375,1450],[405,1448],[440,1450]]);
rect(445,1400,340,100);text('stg__bookings',615,1465,40);
arrow([[790,1450],[825,1446],[860,1450]],{stroke:BLUE,strokeWidth:3.6});
rect(865,1400,330,100);text('fct_bookings',1030,1465,40);
arrow([[1198,1450],[1215,1448],[1232,1450]]);
frame(1237,1350,230,220,'browser');
[[1265,50],[1310,90],[1355,70],[1400,115]].forEach(([x,h])=>rect(x,1550-h,32,h,{fill:INK,fillStyle:'hachure',hachureGap:10,strokeWidth:2.2}));
person(1090,1880,{s:0.38,pose:'point',look:1,mood:'happy',to:[1220,1580]});
cLabel('an',1090-70*0.38,1880-380*0.38,{side:'left'});
signature();
